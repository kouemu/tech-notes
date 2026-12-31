const $=id=>document.getElementById(id);
function calc(){
 const b=Number($('bpm').value),rate=Number($('fps').value);
 if(!b||b<1||b>999){$('beats').textContent='BPMは1〜999で入力してください。';return}
 const body=document.createElement('tbody');
 for(const [label,q] of [['長さ','ミリ秒','フレーム位置','丸め誤差'],...[[.125,'1/8'],[.25,'1/4'],[.5,'1/2'],[1,1],[2,2],[4,4],[8,8],[16,16]].map(([v,l])=>[l+'拍',v])]){
 const tr=document.createElement('tr'),s=60*q/b,n=Math.round(rate*s);
 for(const v of (q==='ミリ秒'?[label,q,'フレーム位置','丸め誤差']:[label,(1000*s).toFixed(2),n,((n/rate-s)*1000).toFixed(2)+' ms'])){
 const cell=document.createElement(q==='ミリ秒'?'th':'td');cell.textContent=v;tr.append(cell)}
 body.append(tr)}
 $('beats').replaceChildren(body)
}
$('bpm').oninput=$('fps').onchange=calc;calc();