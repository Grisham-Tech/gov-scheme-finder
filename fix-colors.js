const fs = require('fs');
const files = [
  'src/components/EligibilityWizard.tsx',
  'src/components/GeminiAssistant.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/blue-600/g, 'emerald-600');
  content = content.replace(/blue-700/g, 'emerald-700');
  content = content.replace(/blue-100/g, 'emerald-100');
  content = content.replace(/blue-500/g, 'emerald-500');
  content = content.replace(/blue-50/g, 'emerald-50');
  content = content.replace(/blue-400/g, 'emerald-400');
  fs.writeFileSync(file, content, 'utf8');
  console.log(`Updated ${file}`);
});
