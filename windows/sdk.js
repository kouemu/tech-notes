const input=document.querySelector('#term'), group=document.querySelector('#family'), results=document.querySelector('#matches'), info=document.querySelector('#info'), more=document.querySelector('#more');
const cache={}, sizes={win32:8,winrt:19};
const base=new URL('./data/',document.currentScript.src);
let limit=25,seq=0;
const el=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;return e};
const norm=s=>s.normalize('NFKC').toLowerCase().trim();
function load(k){
 if(!cache[k])cache[k]=Promise.all(Array.from({length:sizes[k]},async(_,i)=>{
 const r=await fetch(new URL(k+i+'.json',base));if(!r.ok)throw Error();return r.json()
 })).then(parts=>parts.flat().map(row=>({row,key:norm(row.join(' ')),name:norm(row[0])}))).catch(e=>{delete cache[k];throw e});
 return cache[k]
}
async function search(){
 const id=++seq, q=norm(input.value),words=q.split(/\s+/), k=group.value;
 results.replaceChildren(); more.hidden=true;
 if(!q){info.textContent='名前や型を入力してください。空白区切りで複数条件を指定できます。';return}
 info.textContent='索引を読み込み中…';
 try{
 const data=await load(k);if(id!==seq)return;
 const matches=data.filter(x=>words.every(w=>x.key.includes(w)));
 const score=x=>x.name===q?0:x.name.startsWith(words[0])?1:2;
 matches.sort((a,b)=>score(a)-score(b));
 info.textContent=matches.length+' 件中 '+Math.min(limit,matches.length)+' 件を表示';
 more.hidden=matches.length<=limit;
 for(const {row:[n,h,r,p]} of matches.slice(0,limit)){
 const box=document.createElement('details');box.open=matches.length<=3;
 box.append(el('summary',n+' · '+h),el('code',r+' '+n+'('+p+');'));
 const line=el('p',''), link=el('a','機能・引数を Microsoft Learn で検索 ↗');
 link.href='https://learn.microsoft.com/ja-jp/search/?terms='+encodeURIComponent((k==='win32'?n+' '+h:h+' '+n));
 line.append(link);
 if(k==='win32' && /^(WinUser|fileapi|mmeapi|winbase|wingdi|synchapi|combaseapi|handleapi|errhandlingapi)\.h$/i.test(h)){
 const api=el('a','公式リファレンス候補 ↗');
 api.href='https://learn.microsoft.com/ja-jp/windows/win32/api/'+h.slice(0,-2).toLowerCase()+'/nf-'+h.slice(0,-2).toLowerCase()+'-'+n.toLowerCase();line.append(api)}
 box.append(line);results.append(box)}
 }catch{if(id===seq)info.textContent='索引を取得できません。通信を確認し、再入力してください。'}
}
for(const e of [input,group])e.oninput=()=>{limit=25;search()};
more.onclick=()=>{limit+=25;search()};
for(const b of document.querySelectorAll('[data-term]'))b.onclick=()=>{input.value=b.dataset.term;group.value=b.dataset.family;limit=25;search()};
search();