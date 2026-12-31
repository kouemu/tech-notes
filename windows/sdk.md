---
layout: default
title: "Windows SDK 関数・メソッド検索"
parent: windows
order: 1
summary: "Win32系14,094件とWinRTの33,866件を名前や引数で検索。"
keywords: "Win32 WinRT SDK API 関数 索引"
permalink: /windows/sdk/
---

<div class="tool">
<label>対象 <select id="family"><option value="win32">Win32・ネイティブ</option><option value="winrt">Windows Runtime</option></select></label>
<input id="term" type="search" aria-label="SDKを検索" placeholder="例：CreateFileW、WinUser.h、StorageFile" value="MessageBoxW">
<button data-family="win32" data-term="WinUser.h Window">ウィンドウ</button>
<button data-family="win32" data-term="midiOut">MIDI</button>
<button data-family="winrt" data-term="GetFileFromPathAsync">非同期ファイル</button>
<p role="status" id="info"></p><div id="matches"></div>
<button id="more" hidden>次の25件</button>
<noscript>検索にはJavaScriptが必要です。</noscript>
</div>
<script src="{{ '/windows/sdk.js' | relative_url }}?v=2"></script>

## 検索結果の読み方

項目を開くとSDKから抽出した宣言と、主な型の読み方が表示されます。代表的な項目には個別の機能説明も付けています。例えば MessageBoxW の第1引数は親ウィンドウ、第2引数は本文、第3引数はタイトル、第4引数はボタンとアイコンの指定です。関数ごとの入出力、失敗時の値、対応OS、必要なライブラリはリンク先の Microsoft Learn で確認できます。候補リンクが開けないときは隣の検索リンクを使います。

## 収録範囲

Windows SDK 10.0.26100.0 の um と shared から呼び出し規約を手掛かりに抽出し、C++/WinRT の consume インターフェイスからメソッドを抽出しました。件数にはオーバーロード、A/W版、プロパティの取得・設定を含みます。WinRT の auto は戻り値の型推論を表します。名前空間や宣言の一部を短縮しています。

機械抽出のため注釈や修飾子の欠落、条件付き宣言の混在、誤認識があります。コンパイルには正規のヘッダーを使ってください。マクロ、COMの全仮想関数、WDK、.NET、Windows App SDKなどは網羅していません。

[デスクトップAPI総索引](https://learn.microsoft.com/ja-jp/windows/win32/apiindex/windows-api-list) · [WinRT](https://learn.microsoft.com/ja-jp/uwp/api/) · [Windows App SDK](https://learn.microsoft.com/ja-jp/windows/windows-app-sdk/api/winrt/) · [.NET](https://learn.microsoft.com/ja-jp/dotnet/api/)
