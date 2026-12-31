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

呼び出すときは `M5.BtnA.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `bool isHolding(void) const`
- `bool isPressed(void) const`
- `bool isReleased(void) const`
- `bool pressedFor(std::uint32_t ms) const`
- `bool releasedFor(std::uint32_t ms) const`
- `bool wasChangePressed(void) const`
- `bool wasClicked(void) const`
- `bool wasDecideClickCount(void) const`
- `bool wasDoubleClicked(void) const`
- `bool wasHold(void) const`
- `bool wasPressed(void) const`
- `bool wasReleaseFor(std::uint32_t ms) const`
- `bool wasReleased(void) const`
- `bool wasReleasedAfterHold(void) const`
- `bool wasSingleClicked(void) const`
- `button_state_t getState(void) const`
- `std::uint32_t getDebounceThresh(void) const`
- `std::uint32_t getHoldThresh(void) const`
- `std::uint32_t getUpdateMsec(void) const`
- `std::uint32_t lastChange(void) const`
- `std::uint8_t getClickCount(void) const`
- `void setDebounceThresh(std::uint32_t msec)`
- `void setHoldThresh(std::uint32_t msec)`
- `void setRawState(std::uint32_t msec, bool press)`
- `void setState(std::uint32_t msec, button_state_t state)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Button_Class.hpp) · [ライセンス](../../m5-license.txt)
