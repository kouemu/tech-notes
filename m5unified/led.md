---
layout: default
title: "内蔵LED｜M5.Led"
parent: m5unified
order: 12
summary: "LED数を調べ、RGBをまとめて反映する。"
keywords: "M5.Led.begin M5.Led.display M5.Led.getCount M5.Led.getBuffer M5.Led.setBrightness M5.Led.setAutoDisplay M5.Led.setAllColor M5.Led.setAllColor M5.Led.setAllColor M5.Led.setColor M5.Led.setColor M5.Led.setColor M5.Led.setColors M5.Led.getLedType M5.Led.isEnabled M5.Led.getLedInstancePtr M5.Led.setLedInstance"
permalink: /m5unified/led/
---

Led を提供する版と対応機種で利用します。setAllColor は全体、setColor は指定位置を書き換えます。自動反映を切った場合は最後に display が必要です。インデックスは0以上 getCount 未満とし、マトリクスの配線順は1個ずつ点灯して確認します。

## 記述例

```cpp
if (M5.Led.isEnabled() && M5.Led.getCount()) {
  M5.Led.setAutoDisplay(false);
  M5.Led.setBrightness(24);
  M5.Led.setAllColor(0, 100, 255);
  M5.Led.display();
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Led.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `LED_Base* getLedInstancePtr(void) const`  
  LEDドライバーを取得。
- `LED_Base::led_type_t getLedType(size_t index) const`  
  LEDの種別を取得。
- `RGBColor* getBuffer(void)`  
  色バッファを参照。
- `bool begin(void)`  
  LEDを初期化。
- `bool isEnabled(void) const`  
  LEDの有効状態を確認。
- `size_t getCount(void) const`  
  LEDの個数を返す。
- `void display(void)`  
  バッファの内容を実際のLEDへ送信。
- `void setAllColor(T c)`  
  すべてのLEDを同じ色にする。
- `void setAllColor(const RGBColor& color)`  
  すべてのLEDを同じ色にする。
- `void setAllColor(uint8_t red, uint8_t green, uint8_t blue)`  
  すべてのLEDを同じ色にする。
- `void setAutoDisplay(bool enable)`  
  色変更時の自動反映を切り替える。
- `void setBrightness(uint8_t brightness)`  
  全体の明るさを指定。
- `void setColor(size_t index, T c)`  
  指定位置の色を変更。
- `void setColor(size_t index, const RGBColor& color)`  
  指定位置の色を変更。
- `void setColor(size_t index, uint8_t red, uint8_t green, uint8_t blue)`  
  指定位置の色を変更。
- `void setColors(const T* values, size_t index = 0, size_t length = INT32_MAX)`  
  複数の色をまとめて設定。
- `void setLedInstance(std::shared_ptr<LED_Base> instance)`  
  使用するLEDドライバーを設定。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/LED_Class.hpp) · [ライセンス](../../m5-license.txt)
