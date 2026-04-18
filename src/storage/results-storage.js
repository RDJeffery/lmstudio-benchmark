import { writeFile, ensureDir } from '../utils/fs.js';
import path from 'path';

export async function saveResult(modelName, testId, htmlContent, rawResponse) {
  const base = path.resolve('results', modelName);
  await ensureDir(base);
  const htmlPath = path.resolve(base, `${testId}.html`);
  await writeFile(htmlPath, htmlContent || '');

  if (rawResponse !== undefined) {
    const jsonPath = path.resolve(base, `${testId}.json`);
    await writeFile(jsonPath, JSON.stringify(rawResponse, null, 2));
  }
  return { htmlPath };
}
