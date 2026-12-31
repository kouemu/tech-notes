---
layout: default
title: テストページ
topic: サイト動作確認
summary: ページの移動とコードの表示を確認できます。
permalink: /notes/test/
---

技術ノートのテストページです。下のボタンを押すと、表示される数字が1ずつ増えます。

## 動作サンプル

<button type="button" onclick="document.getElementById('count').value++" style="background:#2356dd;color:white;padding:12px 22px;border:0;border-radius:8px;cursor:pointer">＋1</button>　クリック回数　<output id="count" aria-live="polite">0</output>

## 使用したコード

```js
document.getElementById('count').value++;
```
