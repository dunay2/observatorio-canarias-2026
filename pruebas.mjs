import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync('index.html','utf8');
const elements={};
function element(){return {value:'0',selectedIndex:0,checked:false,options:Array.from({length:6},()=>({text:'x'})),selectedOptions:[{text:'x'}],parentNode:{},children:[],replaceChildren(){},innerHTML:''}}
for(const m of html.matchAll(/ id="([^"]+)"/g))elements[m[1]]=element()
const document={getElementById:k=>elements[k],createElement:element};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+String.raw`
assert.equal(att(13).length,113)
assert.equal(X.flatMap(x=>x.a).length,6365)
assert.equal(X.flatMap(x=>x.a).filter(r=>r[2]==='Pleno del Parlamento').length,2455)
for(let j=0;j<4;j++){
 $('mode').selectedIndex=j; $('mode').onchange()
 assert.ok($('topics').innerHTML.includes('<b>'+[199,44,98,57][j]+'</b>'))
}
for(let g=0;g<=8;g++)for(let checked of [true,false]){
 $('group4').value=g;$('full4').checked=checked;render4()
 let expected=D.filter(d=>(!g||groups[g-1]===d.g)&&(!checked||!d.flag))
 assert.equal(($('plot4').innerHTML.match(/<circle /g)||[]).length,expected.length)
 for(let m=0;m<5;m++)for(let h=0;h<(m?13:1);h++){
 $('group').value=g;$('ordinary').checked=checked;$('metric').selectedIndex=m;$('theme').value=h;refresh()
 let count=expected.reduce((s,d)=>s+(m?d.q.filter(([key,tags])=>(m===1||key.split('-')[0]===['','','PO/C','PO/P','PE'][m])&&(!h||tags.includes(h-1))).length:d.t.length),0)
 assert.ok($('info').textContent.includes('· '+fmt(count)+' '))
 }
}
for(let i=0;i<71;i++){$('left3').value=i;$('right3').value=(i+1)%71;compare3();assert.ok(!$('comparison').innerHTML.includes('NaN'))}
`,{document,URLSearchParams,location:{search:''},assert,encodeURIComponent},{timeout:20000})
console.log('OK: 954 filtros de ranking, 18 selecciones del gráfico, 71 parejas y 4 modalidades')

const read = (a,b) => JSON.parse(html.split(a)[1].split(b)[0]);
const D=read('const D=',',V='),X=read('const X=',', E='),V=read(',V=',',R=');
assert.equal(D.length,71);
assert.equal(X.length,D.length);
const q=D.flatMap(d=>d.q);
assert.equal(q.length,3902);
assert.equal(new Set(q.map(([id])=>id)).size,3902);
assert.deepEqual(['PE','PO/C','PO/P'].map(k=>q.filter(([id])=>id.startsWith(k+'-')).length),[579,2447,876]);
assert.equal(D.flatMap(d=>d.t).length,2900);
assert.ok(D.every(d=>d.t.every(([j])=>V[j])));
assert.equal(X.reduce((s,x)=>s+new Set(x.a.map(v=>JSON.stringify(v))).size,0),6365);
assert.ok(html.includes("sel=document.getElementById('mode')"));
console.log('Corte de diciembre validado');
