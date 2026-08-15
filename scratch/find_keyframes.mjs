import fs from 'fs';
const text = fs.readFileSync('reference/analysis/reference_styles.json', 'utf8');

const kfMatches = text.match(/@keyframes[^{]+{(?:[^{}]+|{[^{}]+})+}/g);
console.log('Keyframes:', kfMatches);
