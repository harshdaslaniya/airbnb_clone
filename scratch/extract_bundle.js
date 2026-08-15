const fs = require('fs');
const html = fs.readFileSync('reference/analysis/live_index.html', 'utf8');
const scriptMatch = html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
if (scriptMatch) {
  const code = scriptMatch[1];
  fs.writeFileSync('reference/analysis/live_bundle.js', code);
  console.log('Saved live_bundle.js, length:', code.length);
}
