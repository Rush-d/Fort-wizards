// Packs everything in game/ and assets/ into the single file ../index.html
import fs from 'fs';import {build} from 'esbuild';
const r=await build({entryPoints:['game/main.js'],bundle:true,minify:!process.argv.includes('--dev'),write:false,format:'esm',target:'es2022',legalComments:'none',loader:{'.json':'json'}});
let js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const w=await build({entryPoints:['game/sculptw.js'],bundle:true,minify:true,write:false,format:'iife',target:'es2022',legalComments:'none'});js='window.SCULPT='+JSON.stringify(w.outputFiles[0].text).replace(/<\/script/g,'<\\/script')+';\n'+js;
const f=n=>fs.readFileSync(`node_modules/@fontsource/grandstander/files/grandstander-latin-${n}-normal.woff2`).toString('base64');
const sub={'@F7':f(700),'@F8':f(800),'@AUDIO':fs.readFileSync('assets/audio.json','utf8'),'@JS':js,'@CREDITS':fs.readFileSync('assets/credits.txt','utf8')};
let h=fs.readFileSync('game/index.html','utf8');for(const k in sub)h=h.replace(k,()=>sub[k]);
fs.writeFileSync('../index.html',h);console.log((h.length/1e6).toFixed(2)+' MB');
