import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';

const html = await readFile('dist/index.html', 'utf8');
await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await copyFile('.openai/hosting.json', 'dist/.openai/hosting.json');

const worker = `const html = ${JSON.stringify(html)};\nexport default {\n  async fetch(request, env) {\n    if (env?.ASSETS?.fetch) {\n      const response = await env.ASSETS.fetch(request);\n      if (response.status !== 404) return response;\n    }\n    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' } });\n  }\n};\n`;
await writeFile('dist/server/index.js', worker);
