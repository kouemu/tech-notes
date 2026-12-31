---
layout: default
title: "動かして比べる2Dと3D"
parent: lyric-mv
order: 2
summary: "2Dの横移動、視差、ドリーイン、ズームを同じ構図で比較。"
keywords: "ズーム ドリー 視差 デモ"
permalink: /lyric-mv/compare/
---

<div class="tool">
<label>動き <select id="mode"><option value="flat">2D｜全体を横移動</option><option value="parallax">3D｜カメラを横移動</option><option value="dolly">3D｜カメラを前進</option><option value="zoom">2D｜全体を拡大</option></select></label>
<div id="stage" aria-label="前景の斜線、中央の歌詞、奥の英字の比較"><div class="far" data-depth="-0.6">AIR</div><div class="word" data-depth="0">透明な声</div><div class="near" data-depth="0.35"></div></div>
<button id="play">再生</button> <output id="phase"></output> ／ 2拍（120 BPM）
<input id="seek" type="range" min="0" max="1000" value="0" aria-label="再生位置">
</div>
<script src="{{ '/lyric-mv/view.js' | relative_url }}"></script>

## 比較するポイント

1. 横移動を最後まで再生して停止し、2Dと3Dを切り替えます。中央の文字を基準に、水色の斜線と奥の英字のずれを見ます。
2. カメラ前進と全体拡大を最後の位置で切り替えます。中央の文字はどちらも開始時の1.25倍ですが、斜線と背景の倍率が違います。
3. スライダーで中間位置へ戻し、動きの速いところで文字を読めるか確認します。

CSSの透視投影を使った説明用の作例です。破線は画面端から8%内側の目安で、特定のソフトの規定値ではありません。
