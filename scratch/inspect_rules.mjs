import fs from 'fs';
const text = fs.readFileSync('reference/analysis/reference_styles.json', 'utf8');

const regex = /([^{}]+)\{([^}]+)\}/g;
let match;
const rules = [];
while ((match = regex.exec(text)) !== null) {
  rules.push({ selector: match[1].trim(), body: match[2].trim() });
}

console.log('Total rules in reference_styles.json:', rules.length);
const closeRelated = rules.filter(r => /bNHEUf|cqnRCd|zwFSmY|mdAcnz|LsDhqL|yBjuYG|TCWfOg|ffpbhP/i.test(r.selector));
console.log('Close/Modal related rules:', closeRelated);
