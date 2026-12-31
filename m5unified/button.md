---
layout: default
title: "ボタン操作｜M5.BtnA"
parent: m5unified
order: 3
summary: "押下・解放・長押し・ダブルクリックの違いを確認する。"
keywords: "M5.BtnA.wasSingleClicked M5.BtnA.wasDoubleClicked M5.BtnA.wasDecideClickCount M5.BtnA.getClickCount M5.BtnA.wasReleased M5.BtnA.wasReleasedAfterHold M5.BtnA.wasReleaseFor M5.BtnA.releasedFor M5.BtnA.setDebounceThresh M5.BtnA.setHoldThresh M5.BtnA.setRawState M5.BtnA.setState M5.BtnA.getState M5.BtnA.lastChange M5.BtnA.getDebounceThresh M5.BtnA.getHoldThresh M5.BtnA.getUpdateMsec M5.BtnA.wasClicked M5.BtnA.wasHold M5.BtnA.isHolding M5.BtnA.wasChangePressed M5.BtnA.isPressed M5.BtnA.isReleased M5.BtnA.wasPressed M5.BtnA.pressedFor"
permalink: /m5unified/button/
---

|目的|判定|発生タイミング|
|---|---|---|
|メニューを1段進める|wasPressed()|押し始めに1回|
|押し続けて移動|isPressed()|押下中の各更新|
|離した位置で確定|wasReleased()|離した更新|
|長押しで設定を開く|wasHold()|しきい値到達時|
|長押しの間だけ点灯|isHolding()|しきい値以降の押下中|
|短いクリックに即応|wasClicked()|短押しの解放時|

単発とダブルで処理を分ける場合は、クリック回数が確定するまで待つ wasSingleClicked を使います。wasClicked と併用すると、ダブルの途中で単発の処理まで実行されます。setDebounceThresh は接点のばたつきを抑える時間、setHoldThresh は長押し判定時間です。どちらもミリ秒です。

## 記述例

```cpp
// setup の M5.begin 後
M5.BtnA.setHoldThresh(600);

// loop の M5.update 後
auto& key = M5.BtnA;
if (key.wasHold()) Serial.println("hold");
if (key.wasSingleClicked()) Serial.println("single");
if (key.wasDoubleClicked()) Serial.println("double");
```

## 公開メソッドの宣言

呼び出すときは `M5.BtnA.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `bool isHolding(void) const`  
  長押し継続中かを判定。
- `bool isPressed(void) const`  
  現在押されているか。
- `bool isReleased(void) const`  
  現在離されているか。
- `bool pressedFor(std::uint32_t ms) const`  
  指定ミリ秒以上押し続けているか。
- `bool releasedFor(std::uint32_t ms) const`  
  離してから指定ミリ秒以上経過。
- `bool wasChangePressed(void) const`  
  押下状態が前回から変化したか。
- `bool wasClicked(void) const`  
  短押しを離した瞬間。
- `bool wasDecideClickCount(void) const`  
  連続クリックの回数が確定した瞬間。
- `bool wasDoubleClicked(void) const`  
  2回クリックが確定した瞬間。
- `bool wasHold(void) const`  
  長押しの成立時に1回。
- `bool wasPressed(void) const`  
  押し始めた瞬間。
- `bool wasReleaseFor(std::uint32_t ms) const`  
  指定ミリ秒以上押してから離した瞬間。
- `bool wasReleased(void) const`  
  押下から解放へ変わった瞬間。
- `bool wasReleasedAfterHold(void) const`  
  長押し後に離した瞬間。
- `bool wasSingleClicked(void) const`  
  1回クリックが確定した瞬間。
- `button_state_t getState(void) const`  
  現在のイベント種別を取得。
- `std::uint32_t getDebounceThresh(void) const`  
  チャタリング除去の設定値。
- `std::uint32_t getHoldThresh(void) const`  
  長押しの設定値。
- `std::uint32_t getUpdateMsec(void) const`  
  最後に更新した時刻。
- `std::uint32_t lastChange(void) const`  
  最後に状態が変化した時刻。
- `std::uint8_t getClickCount(void) const`  
  連続クリックの回数を取得。
- `void setDebounceThresh(std::uint32_t msec)`  
  チャタリング除去時間をミリ秒で設定。
- `void setHoldThresh(std::uint32_t msec)`  
  長押し判定までの時間を設定。
- `void setRawState(std::uint32_t msec, bool press)`  
  時刻と未処理の押下値を入力。
- `void setState(std::uint32_t msec, button_state_t state)`  
  指定時刻のボタン状態を直接設定。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Button_Class.hpp) · [ライセンス](../../m5-license.txt)
