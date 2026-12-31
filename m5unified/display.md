---
layout: default
title: "画面描画｜M5.Display"
parent: m5unified
order: 2
summary: "M5GFXで文字やメーターを描き、更新範囲を限定する。"
keywords: "setRotation width height fillRect setCursor printf fillScreen setTextColor setTextSize pushSprite M5Canvas"
permalink: /m5unified/display/
---

M5.Display は M5GFX の描画APIを提供します。画面左上が原点で、右が X の正方向、下が Y の正方向です。setRotation 後に width と height を読み取ると、回転後のサイズに合わせて配置できます。

## 押した回数を表示する

```cpp
#include <M5Unified.h>
unsigned count = 0;
void drawCount() {
  auto& d = M5.Display;
  d.fillRect(0, 0, d.width(), 24, TFT_BLACK);
  d.setCursor(4, 4);
  d.printf("Count: %u", count);
}
void setup() {
  M5.begin();
  M5.Display.setRotation(1);
  M5.Display.fillScreen(TFT_BLACK);
  M5.Display.setTextColor(TFT_WHITE, TFT_BLACK);
  M5.Display.setTextSize(2);
  drawCount();
}
void loop() {
  M5.update();
  if (M5.BtnA.wasPressed()) { ++count; drawCount(); }
  delay(1);
}
```

fillRect の順番は左、上、幅、高さ、色です。数値が短くなったときに古い桁を残さないよう、行を消してから描きます。背景が複雑なら M5Canvas に背景と文字を描き、pushSprite で一括転送します。RGB565なら画像部分の目安は幅×高さ×2バイトです。

[公式 M5GFX](https://github.com/m5stack/M5GFX)
