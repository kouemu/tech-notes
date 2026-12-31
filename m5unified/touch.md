---
layout: default
title: "タッチとドラッグ｜M5.Touch"
parent: m5unified
order: 4
summary: "接触点ごとの座標とイベントを取り出す。"
keywords: "M5.Touch.getCount M5.Touch.getDetail M5.Touch.getTouchPointRaw M5.Touch.setHoldThresh M5.Touch.setFlickThresh M5.Touch.isEnabled M5.Touch.begin M5.Touch.update M5.Touch.end"
permalink: /m5unified/touch/
---

getCount でその更新の情報数を調べてから、0始まりの番号を getDetail に渡します。wasPressed で起点を記録し、isDragging の間は現在位置との差をスクロール量にします。ドラッグ中にボタンを誤作動させないため、タップの確定は離した時点で移動量を確認してから行います。

getDetail は内部データへの参照です。次の更新でも必要な座標は変数へコピーします。回転時は画面の四隅を触り、描画座標と入力の向きが合うか確認します。

## 記述例

```cpp
if (M5.Touch.isEnabled()) {
  for (int i = 0; i < M5.Touch.getCount(); ++i) {
    const auto& p = M5.Touch.getDetail(i);
    if (p.wasPressed() || p.isDragging())
      Serial.printf("%d, %d\n", p.x, p.y);
  }
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Touch.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `bool isEnabled(void) const`
- `const m5gfx::touch_point_t& getTouchPointRaw(std::size_t index = 0) const`
- `const touch_detail_t& getDetail(std::size_t index = 0) const`
- `std::uint8_t getCount(void) const`
- `void begin(m5gfx::LGFX_Device* gfx)`
- `void end(void)`
- `void setFlickThresh(std::uint16_t distance)`
- `void setHoldThresh(std::uint16_t msec)`
- `void update(std::uint32_t msec)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Touch_Class.hpp) · [ライセンス](../../m5-license.txt)
