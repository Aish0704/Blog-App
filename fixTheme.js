const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/shree/OneDrive/Desktop/My project/blog-admin/app';

const walkSync = (d) => {
    fs.readdirSync(d).forEach(file => {
        const fullPath = path.join(d, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkSync(fullPath);
        } else if (fullPath.endsWith('.tsx')) {
            let c = fs.readFileSync(fullPath, 'utf8');

            // 1. Remove background gradients
            c = c.replace(/\bbg-gradient-to-[a-z]+\b/g, '');
            c = c.replace(/\bfrom-[a-z]+-\d+(\/\d+)?\b/g, '');
            c = c.replace(/\bvia-[a-z]+-\d+(\/\d+)?\b/g, '');
            c = c.replace(/\bto-[a-z]+-\d+(\/\d+)?\b/g, '');
            c = c.replace(/\bto-transparent\b/g, '');
            c = c.replace(/\btext-transparent\b/g, '');
            c = c.replace(/\bbg-clip-text\b/g, '');

            // 2. Change all blue to orange
            c = c.replace(/blue/g, 'orange');
            
            // 3. Change all gray/slate/zinc/neutral backgrounds to black
            c = c.replace(/\bbg-(gray|slate|zinc|neutral)-\d+(\/\d+)?\b/g, 'bg-black');
            
            // 4. Change all emerald/red/yellow to orange (leftovers)
            c = c.replace(/emerald/g, 'orange');
            c = c.replace(/yellow/g, 'orange');

            // 5. Enforce solid black where min-h-screen or text-white is used and it might be lacking bg
            c = c.replace(/min-h-screen/g, 'min-h-screen bg-black');
            c = c.replace(/h-screen bg-black/g, 'h-screen bg-black'); // prevent dups
            c = c.replace(/min-h-screen bg-black bg-black/g, 'min-h-screen bg-black');

            fs.writeFileSync(fullPath, c, 'utf8');
        }
    });
};

walkSync(dir);
console.log('Backgrounds set to pure black and orange. Removed blue gradients.');
