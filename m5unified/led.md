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

呼び出すときは `M5.Led.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `LED_Base* getLedInstancePtr(void) const`
- `LED_Base::led_type_t getLedType(size_t index) const`
- `RGBColor* getBuffer(void)`
- `bool begin(void)`
- `bool isEnabled(void) const`
- `size_t getCount(void) const`
- `void display(void)`
- `void setAllColor(T c)`
- `void setAllColor(const RGBColor& color)`
- `void setAllColor(uint8_t red, uint8_t green, uint8_t blue)`
- `void setAutoDisplay(bool enable)`
- `void setBrightness(uint8_t brightness)`
- `void setColor(size_t index, T c)`
- `void setColor(size_t index, const RGBColor& color)`
- `void setColor(size_t index, uint8_t red, uint8_t green, uint8_t blue)`
- `void setColors(const T* values, size_t index = 0, size_t length = INT32_MAX)`
- `void setLedInstance(std::shared_ptr<LED_Base> instance)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/LED_Class.hpp) · [ライセンス](../../m5-license.txt)
