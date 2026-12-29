const fs=require('fs');
process.chdir(__dirname+'/dist');
const read=f=>fs.readFileSync(f,'utf8');
const uri=f=>'data:'+({woff2:'font/woff2',webp:'image/webp',png:'image/png'})[f.split('.').pop()]+';base64,'+fs.readFileSync(f).toString('base64');
const css=read('style.css').replace(/url\(([^)]+\.(?:woff2|webp))\)/g,(_,f)=>'url('+uri(f)+')');
const html=read('index.html').replace(/<link rel="preload"[^>]*>/g,'').replace('<body ', '<body data-offline ').replace(/(src|href)="([a-z-]+\.png)"/g,(_,attr,file)=>attr+'="'+uri(file)+'"').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>').replace(/<script defer src="(app|demos|showcase)\.js"><\/script>/g,'').replace('</body>',()=>'<script>'+['app.js','demos.js','showcase.js'].map(read).join('\n;\n')+'</script></body>');
const licenses=fs.readdirSync('.').filter(f=>f.endsWith('-LICENSE.txt')).map(read).join('\n');
fs.writeFileSync('openWidget.html',html.replace('</body>',()=>'<template>'+licenses.replaceAll('<','&lt;')+'</template></body>'));
