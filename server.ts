import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {
  getPublicPortfolio,
  getPublicProjectBySlug,
  publicProjects,
} from './server/publicData.js';

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const CV_FILES = {
  en: 'Stenia_Luiz_Santos_CV_Public_EN.pdf',
  pt: 'Stenia_Luiz_Santos_CV_Public_PT.pdf',
} as const;

const PORTFOLIO_HEADLINE =
  'Senior Data Engineer | Technical Leadership · AI & Solution Architecture';

function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getStaticRoot(): string {
  return path.resolve(process.cwd(), IS_PROD ? 'dist' : 'public');
}

function isValidPdfFile(filePath: string): boolean {
  try {
    if (!fs.existsSync(filePath)) return false;
    const stat = fs.statSync(filePath);
    if (!stat.isFile() || stat.size < 8) return false;
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(5);
    fs.readSync(fd, buf, 0, 5, 0);
    fs.closeSync(fd);
    return buf.toString('ascii') === '%PDF-';
  } catch {
    return false;
  }
}

function resolveCvPath(lang: 'en' | 'pt'): string | null {
  const filename = CV_FILES[lang];
  const candidates = [
    path.join(getStaticRoot(), 'cv', filename),
    path.resolve(process.cwd(), 'public', 'cv', filename),
  ];
  for (const candidate of candidates) {
    if (isValidPdfFile(candidate)) return candidate;
  }
  return null;
}

function getPublicBaseUrl(req: express.Request): string {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, '');
  const host = req.get('host');
  if (host) return `${req.protocol}://${host}`;
  return '';
}

function injectSeoMeta(
  rawHtml: string,
  reqUrl: string,
  req: express.Request
): { html: string; statusCode: number } {
  try {
    const parsedUrl = new URL(reqUrl, 'http://localhost');
    const pathParamLang = parsedUrl.searchParams.get('lang')?.toLowerCase();
    const isEnPrefix =
      parsedUrl.pathname === '/en' || parsedUrl.pathname.startsWith('/en/');
    const isPtPrefix =
      parsedUrl.pathname === '/pt' || parsedUrl.pathname.startsWith('/pt/');
    const lang: 'en' | 'pt' =
      pathParamLang === 'pt' || isPtPrefix
        ? 'pt'
        : pathParamLang === 'en' || isEnPrefix
        ? 'en'
        : 'en';

    const baseUrl = getPublicBaseUrl(req);
    const staticRoot = getStaticRoot();

    const projectMatch = parsedUrl.pathname.match(
      /^\/(?:(?:en|pt)\/)?projects\/([a-z0-9-]+)$/
    );
    const slug = projectMatch?.[1] || parsedUrl.searchParams.get('project') || '';

    let statusCode = 200;
    let titleText = `Stênia Luiz Santos — ${PORTFOLIO_HEADLINE}`;
    let descText =
      lang === 'pt'
        ? 'Trabalho diretamente com clientes para entender problemas operacionais, projetar a arquitetura e desenvolver aplicações e plataformas de dados com IA.'
        : 'I work directly with customers to understand operational problems, design the architecture, and build applications and data platforms that use AI.';
    let ogImagePath = '/og-cover.png';
    let ogImageAlt = `Stênia Luiz Santos — ${PORTFOLIO_HEADLINE}`;
    let canonicalPath =
      pathParamLang || isEnPrefix || isPtPrefix ? `/?lang=${lang}` : '/';

    if (projectMatch || parsedUrl.searchParams.has('project')) {
      const project =
        slug && /^[a-z0-9-]+$/.test(slug)
          ? getPublicProjectBySlug(slug)
          : undefined;
      if (project) {
        titleText = `${project.title[lang]} | Stênia Luiz Santos`;
        descText = project.summary[lang].slice(0, 160);
        canonicalPath = `/projects/${project.slug}?lang=${lang}`;
        const localizedCover =
          lang === 'pt' ? `og/${project.slug}-pt.png` : `og/${project.slug}.png`;
        if (fs.existsSync(path.join(staticRoot, localizedCover))) {
          ogImagePath = `/${localizedCover}`;
        } else if (fs.existsSync(path.join(staticRoot, `og/${project.slug}.png`))) {
          ogImagePath = `/og/${project.slug}.png`;
        }
        ogImageAlt = `${project.title[lang]} — Stênia Luiz Santos`;
      } else {
        // Generic 404 — reveals neither retired identifiers nor replacement routes
        statusCode = 404;
        titleText =
          lang === 'pt'
            ? 'Página não encontrada | Stênia Luiz Santos'
            : 'Page not found | Stênia Luiz Santos';
        descText =
          lang === 'pt'
            ? 'O endereço solicitado não está disponível neste portfólio público.'
            : 'The requested page is not available on this public portfolio.';
        canonicalPath = '';
      }
    } else if (
      parsedUrl.pathname !== '/' &&
      parsedUrl.pathname !== '/en' &&
      parsedUrl.pathname !== '/pt' &&
      parsedUrl.pathname !== '/en/' &&
      parsedUrl.pathname !== '/pt/'
    ) {
      statusCode = 404;
      titleText =
        lang === 'pt'
          ? 'Página não encontrada | Stênia Luiz Santos'
          : 'Page not found | Stênia Luiz Santos';
      descText =
        lang === 'pt'
          ? 'O endereço solicitado não está disponível neste portfólio público.'
          : 'The requested page is not available on this public portfolio.';
      canonicalPath = '';
    }

    const title = escapeHtml(titleText);
    const desc = escapeHtml(descText);
    const imageUrl = escapeHtml(baseUrl ? `${baseUrl}${ogImagePath}` : ogImagePath);
    const imageAlt = escapeHtml(ogImageAlt);
    const canonicalUrl = baseUrl && canonicalPath ? `${baseUrl}${canonicalPath}` : '';
    const ogLocale = lang === 'pt' ? 'pt_BR' : 'en_US';
    const ogAltLocale = lang === 'pt' ? 'en_US' : 'pt_BR';

    let out = rawHtml
      .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(
        /<meta name="description" content=".*?"\s*\/?>/,
        `<meta name="description" content="${desc}" />`
      )
      .replace(
        /<meta property="og:title" content=".*?"\s*\/?>/,
        `<meta property="og:title" content="${title}" />`
      )
      .replace(
        /<meta property="og:description" content=".*?"\s*\/?>/,
        `<meta property="og:description" content="${desc}" />`
      )
      .replace(
        /<meta property="og:locale" content=".*?"\s*\/?>/,
        `<meta property="og:locale" content="${ogLocale}" />`
      )
      .replace(
        /<meta property="og:locale:alternate" content=".*?"\s*\/?>/,
        `<meta property="og:locale:alternate" content="${ogAltLocale}" />`
      )
      .replace(
        /<meta property="og:image" content=".*?"\s*\/?>/,
        `<meta property="og:image" content="${imageUrl}" />`
      )
      .replace(
        /<meta property="og:image:alt" content=".*?"\s*\/?>/,
        `<meta property="og:image:alt" content="${imageAlt}" />`
      )
      .replace(
        /<meta name="twitter:title" content=".*?"\s*\/?>/,
        `<meta name="twitter:title" content="${title}" />`
      )
      .replace(
        /<meta name="twitter:description" content=".*?"\s*\/?>/,
        `<meta name="twitter:description" content="${desc}" />`
      )
      .replace(
        /<meta name="twitter:image" content=".*?"\s*\/?>/,
        `<meta name="twitter:image" content="${imageUrl}" />`
      )
      .replace(
        /<meta name="twitter:image:alt" content=".*?"\s*\/?>/,
        `<meta name="twitter:image:alt" content="${imageAlt}" />`
      );

    if (canonicalUrl) {
      out = out.replace(
        '</head>',
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />\n</head>`
      );
    }

    return { html: out, statusCode };
  } catch {
    return { html: rawHtml, statusCode: 200 };
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Never serve internal prompt attachments placed in public/assets/aistudio
  app.use('/assets/aistudio', (_req, res) => {
    res.status(404).type('text/plain').send('Not found');
  });

  // Public PDF CVs — serve ONLY when approved file exists and is a valid PDF
  app.get('/cv/:filename', (req, res) => {
    const filename = String(req.params.filename || '');
    const lang =
      filename === CV_FILES.en ? 'en' : filename === CV_FILES.pt ? 'pt' : null;
    if (!lang) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    const pdfPath = resolveCvPath(lang);
    if (!pdfPath) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${CV_FILES[lang]}"`);
    res.sendFile(pdfPath);
  });

  // ---------------- PUBLIC READ-ONLY API ----------------
  app.get('/api/public/portfolio', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(getPublicPortfolio());
  });

  app.get('/api/public/projects/:slug', (req, res) => {
    const slug = String(req.params.slug || '').trim();
    if (!/^[a-z0-9-]+$/.test(slug)) {
      res.status(404).json({ error: 'Not found.' });
      return;
    }
    const match = getPublicProjectBySlug(slug);
    if (!match) {
      res.status(404).json({ error: 'Not found.' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json(match);
  });

  app.get('/api/public/cv-status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      en: Boolean(resolveCvPath('en')),
      pt: Boolean(resolveCvPath('pt')),
    });
  });

  // Robots & sitemap (strictly listing current public routes)
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getPublicBaseUrl(req);
    const lines = ['User-agent: *', 'Allow: /'];
    if (baseUrl) lines.push(`Sitemap: ${baseUrl}/sitemap.xml`);
    res.type('text/plain').send(lines.join('\n'));
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getPublicBaseUrl(req) || 'https://example.invalid';
    const urls = [
      `${baseUrl}/`,
      `${baseUrl}/?lang=en`,
      `${baseUrl}/?lang=pt`,
      ...publicProjects.flatMap((p) => [
        `${baseUrl}/projects/${p.slug}?lang=en`,
        `${baseUrl}/projects/${p.slug}?lang=pt`,
      ]),
    ];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`),
      '</urlset>',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  // ---------------- VITE / STATIC SERVING ----------------
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        if (url.startsWith('/api/') || url.startsWith('/og/')) {
          res.status(404).type('text/plain').send('Not found');
          return;
        }
        const rawHtml = fs.readFileSync(
          path.resolve(process.cwd(), 'index.html'),
          'utf8'
        );
        const { html: seoHtml, statusCode } = injectSeoMeta(rawHtml, url, req);
        const html = await vite.transformIndexHtml(url, seoHtml);
        res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));

    app.use('*', (req, res) => {
      const url = req.originalUrl;
      if (url.startsWith('/api/') || url.startsWith('/og/')) {
        res.status(404).type('text/plain').send('Not found');
        return;
      }
      const indexPath = path.join(distDir, 'index.html');
      const rawHtml = fs.readFileSync(indexPath, 'utf8');
      const { html, statusCode } = injectSeoMeta(rawHtml, url, req);
      res.status(statusCode).set({ 'Content-Type': 'text/html' }).send(html);
    });
  }

  app.listen(PORT, process.env.PORTFOLIO_HOST || '0.0.0.0', () => {
    console.log(
      `Public portfolio listening on http://localhost:${PORT} (${IS_PROD ? 'prod' : 'dev'})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
