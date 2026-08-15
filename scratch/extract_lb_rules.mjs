import fs from 'fs';
const text = fs.readFileSync('reference/analysis/reference_styles.json', 'utf8');

const regex = /([^{}]+)\{([^}]+)\}/g;
let match;
const rules = [];
while ((match = regex.exec(text)) !== null) {
  rules.push({ selector: match[1].trim(), body: match[2].trim() });
}

const lbRules = rules.filter(r => /zFbfbh|LWXeEY|CscuGL|QIemms|lVGbrm|iRDAKc|VPKRNC|SSnzPz|KNOVTi|VTIXSd|VkQoEV|lbFade/i.test(r.selector) || /lbFade/i.test(r.body));
console.log('Lightbox related rules:', JSON.stringify(lbRules, null, 2));
