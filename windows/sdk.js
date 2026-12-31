const types={
 HWND:'ウィンドウのハンドル',HINSTANCE:'モジュールのインスタンスハンドル',HMODULE:'モジュールハンドル',HANDLE:'対象の種類で解放方法が変わるハンドル',HDC:'描画先のデバイスコンテキスト',HGDIOBJ:'GDIオブジェクトのハンドル',HBITMAP:'ビットマップのハンドル',HKEY:'レジストリキーのハンドル',HMENU:'メニューのハンドル',HMIDIOUT:'MIDI出力ポート',MMRESULT:'マルチメディア処理の結果コード',HRESULT:'SUCCEEDEDまたはFAILEDで判定する結果コード',BOOL:'整数型の真偽値。エラー時の特別な値は各仕様を確認',DWORD:'符号なし32ビット整数',WORD:'符号なし16ビット整数',BYTE:'符号なし8ビット整数',LONG:'符号付き32ビット整数',UINT:'符号なし整数',INT:'符号付き整数',LPSTR:'書き込み可能な8ビット文字列へのポインター',LPCSTR:'読み取り用の8ビット文字列へのポインター',LPCWSTR:'読み取り用のUTF-16文字列へのポインター',LPWSTR:'書き込み可能なUTF-16文字列へのポインター',LPVOID:'型を指定しないポインター',LPCVOID:'読み取り用の汎用ポインター',LPDWORD:'DWORDへのポインター',LPMSG:'メッセージ構造体へのポインター',WPARAM:'メッセージ固有の符号なし整数',LPARAM:'メッセージ固有の符号付き整数',LRESULT:'メッセージの処理結果',SIZE_T:'ポインター幅の符号なしサイズ型',hstring:'WinRTの文字列',IAsyncOperation:'値を返す非同期操作',IAsyncAction:'完了を待てる非同期操作',auto:'C++の型推論。実際の戻り型は公開クラスの資料を参照',void:'戻り型なら値を返さない。引数欄の単独voidは引数なし'};
const notes={
 MessageBoxW:'メッセージを表示して押されたボタンのIDを返します。0は失敗です。',
 RegisterClassW:'ウィンドウクラスを登録します。成功時はクラスアトム、失敗時は0です。',
 CreateWindowExW:'拡張スタイル付きでウィンドウを作成します。失敗時はNULLです。',
 DefWindowProcW:'アプリで処理しないメッセージを既定の処理へ渡します。',
 ShowWindow:'表示状態を変更します。戻り値は変更前に表示されていたかを示します。',
 GetMessageW:'メッセージを待ちます。0は終了、-1はエラーです。',
 TranslateMessage:'仮想キーのメッセージから文字メッセージを生成します。',
 DispatchMessageW:'対象ウィンドウの処理関数へメッセージを渡します。',
 PostQuitMessage:'現在のスレッドに終了を要求します。引数は終了コードです。',
 DestroyWindow:'ウィンドウを破棄します。作成元のスレッドから呼びます。',
 BeginPaint:'WM_PAINTの処理を開始します。取得した描画先はEndPaintと対にします。',
 EndPaint:'BeginPaintで開始した再描画を終了します。',
 InvalidateRect:'領域を無効化し、再描画の対象にします。',
 TextOutW:'指定位置に指定文字数の文字列を描画します。',
 GetClientRect:'クライアント領域を取得します。左上は原点です。',
 GetWindowRect:'ウィンドウの外接矩形を画面座標で取得します。',
 CreateFileW:'ファイルやデバイスを開きます。失敗はINVALID_HANDLE_VALUEです。',
 ReadFile:'指定したバッファへ読み込みます。要求サイズと実際のバイト数を区別します。',
 WriteFile:'ハンドルの指す対象にデータを書き込みます。実際の書き込み量を確認します。',
 CloseHandle:'対応するカーネルオブジェクトのハンドルを閉じます。',
 GetLastError:'現在のスレッドの最終エラーコードを取得します。対象API失敗の直後に呼びます。',
 CoInitializeEx:'呼び出しスレッドのCOMを初期化します。S_FALSEも終了処理が必要です。',
 CoCreateInstance:'クラスIDでCOMオブジェクトを作成し、要求したインターフェイスを取得します。',
 CoUninitialize:'このスレッドのCOM初期化を1回分解除します。',
 midiOutOpen:'出力デバイス番号を指定してMIDI出力を開きます。',
 midiOutShortMsg:'ステータスとデータを下位バイトから詰めた短いMIDIメッセージを送ります。',
 midiOutClose:'MIDI出力ポートを閉じます。',
 midiOutGetNumDevs:'利用可能なMIDI出力数を取得します。',
 QueryPerformanceCounter:'高分解能カウンターの現在値を取得します。差分を周波数で割ると秒になります。',
 QueryPerformanceFrequency:'高分解能カウンターの1秒あたりのカウント数を取得します。',
 RegisterRawInputDevices:'利用する入力デバイスの種類と通知先を登録します。',
 GetRawInputData:'WM_INPUTで通知された入力データを取得します。',
 GetFileFromPathAsync:'絶対パスからファイルを非同期で取得します。',
 ReadTextAsync:'ファイルの内容を文字列として非同期で読み出します。'};
function explain(box,n,r,p,h){
 if(Object.hasOwn(notes,n))box.append(el('p',notes[n]));
 const used=[...new Set((r+' '+p).match(/[A-Za-z_]\w*/g)||[])].filter(t=>Object.hasOwn(types,t));
 if(used.length){let ul=el('ul','');for(const t of used)ul.append(el('li',t+' — '+types[t]));box.append(ul)}
 if(r==='auto'){
 const ns=h.slice(0,h.lastIndexOf('.')).toLowerCase();
 const l=el('a','名前空間の公式資料 ↗');l.href='https://learn.microsoft.com/ja-jp/uwp/api/'+ns;box.append(l)}
}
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
 explain(box,n,r,p,h);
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