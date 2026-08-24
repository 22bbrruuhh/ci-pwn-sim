// Sim marker: prints non-secret environment facts only. Never prints the value.
const line = [
  new Date().toISOString(),
  'poc-marker',
  'has_key=' + Boolean(process.env.GEMINI_API_KEY),
  'key_len=' + (process.env.GEMINI_API_KEY || '').length,
  'repo=' + (process.env.GITHUB_REPOSITORY || ''),
  'wf=' + (process.env.GITHUB_WORKFLOW || ''),
].join(' ');
console.log('[poc-marker]', line);
