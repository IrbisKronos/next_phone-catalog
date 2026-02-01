const fs = require('fs');
const glob = require('glob').sync || require('glob').globSync;

// Find all .module.scss files
const files = glob('**/*.module.scss', {  });

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  // Fix all variations of escaped $
  if (content.includes('\$')) {
    content = content.replace(/\\$/g, '$');
    changed = true;
  }
  
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed:', file);
  }
});

console.log('\n=== All SCSS files fixed! ===\n');
