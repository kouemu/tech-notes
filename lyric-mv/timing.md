---
layout: default
title: "拍とフレームの計算機"
parent: lyric-mv
order: 1
summary: "BPMとfpsから動きの長さ、キーフレーム位置、丸め誤差を求める。"
keywords: "BPM fps キーフレーム"
permalink: /lyric-mv/timing/
---

<div class="tool">
<label>テンポ（四分音符＝1拍）<input id="bpm" type="number" min="1" max="999" step="any" value="132"></label>
<label>フレームレート <select id="fps"><option>12</option><option>24</option><option selected>30</option><option>60</option></select> fps</label>
<table id="beats" aria-label="拍数とフレームの対応表"></table>
</div>
<script src="{{ '/lyric-mv/lab.js' | relative_url }}"></script>

## キーを打つ位置

1拍の秒数は60÷BPMです。曲の基準位置を0フレームとして、拍数×60×fps÷BPMを最後に四捨五入します。誤差がプラスなら本来の時刻より後ろです。

132 BPM・30 fpsでは1拍が約13.64フレームです。毎拍14フレームずつ進めると16拍後は224フレームですが、基準から計算すれば218フレームです。この6フレーム差は0.2秒に相当します。

## 発音に合わせる

歌詞が強拍で読める状態になるよう、移動に使う時間を逆算します。例えば1/2拍で着地させるなら、着地の約7フレーム前から動かします。テンポ変化がある場合は区間ごとに時間を積算し、変化点で基準を取り直します。
