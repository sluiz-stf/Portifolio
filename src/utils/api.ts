import type { PublicCvStatus, PublicPortfolioPayload } from '../shared/types';

async function handleJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const err = await res.json();
      if (err?.error) message = err.error;
    } catch {
      // ignore non-json error bodies
    }
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export async function fetchPublicPortfolio(): Promise<PublicPortfolioPayload> {
  const res = await fetch('/api/public/portfolio', { cache: 'no-store' });
  return handleJson<PublicPortfolioPayload>(res);
}

export async function fetchPublicCvStatus(): Promise<PublicCvStatus> {
  try {
    const res = await fetch('/api/public/cv-status', { cache: 'no-store' });
    if (!res.ok) return { en: false, pt: false };
    const data = (await res.json()) as Partial<PublicCvStatus>;
    return {
      en: Boolean(data.en),
      pt: Boolean(data.pt),
    };
  } catch {
    return { en: false, pt: false };
  }
}
