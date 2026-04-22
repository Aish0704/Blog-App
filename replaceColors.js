const fs = require('fs');
const files = [
  'c:/Users/shree/OneDrive/Desktop/My project/blog-admin/app/blog/page.tsx',
  'c:/Users/shree/OneDrive/Desktop/My project/blog-admin/app/admin/page.tsx',
  'c:/Users/shree/OneDrive/Desktop/My project/blog-admin/app/login/page.tsx',
  'c:/Users/shree/OneDrive/Desktop/My project/blog-admin/app/components/BlogCard.tsx'
];

files.forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  
  // Transform emerald scheme to orange
  c = c.replace(/emerald/g, 'orange');
  
  // Transform slate to black
  c = c.replace(/slate-950/g, 'black');
  
  // Transform blue gradients to yellow/red to match orange themes
  c = c.replace(/from-blue-400 to-orange-400/g, 'from-yellow-400 to-orange-500');
  c = c.replace(/to-blue-500/g, 'to-yellow-500');
  
  // Transform the specific rgba color used in box-shadows (emerald is rgb(16,185,129), orange is rgb(249,115,22))
  c = c.replace(/rgba\(16,185,129/g, 'rgba(249,115,22');
  
  fs.writeFileSync(f, c, 'utf8');
});

console.log("Colors updated across UI files!");
