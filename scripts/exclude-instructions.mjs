import { rmSync } from 'node:fs';

// Only remove the generated copies of AI Studio attachments from the build.
rmSync(new URL('../dist/assets/aistudio/', import.meta.url), { recursive: true, force: true });
