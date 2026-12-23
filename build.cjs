const fs=require('fs');
const encode=f=>fs.readFileSync(f).toString('base64');
let h=fs.readFileSync('template.txt','utf8').replace(/@@(media\d+\.bin)@@/g,(_,f)=>encode(f)).replace(/\ba\d+\.(png|woff2)\b/g,(f,t)=>'data:'+(t==='png'?'image/':'font/')+t+';base64,'+encode(f));
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/index.html',h);
