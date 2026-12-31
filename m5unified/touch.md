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

呼び出すときは `M5.Touch.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `bool isEnabled(void) const`  
  タッチ入力の有効状態を確認。
- `const m5gfx::touch_point_t& getTouchPointRaw(std::size_t index = 0) const`  
  変換前のタッチ情報を取得。
- `const touch_detail_t& getDetail(std::size_t index = 0) const`  
  指定した接触点の座標・状態を参照。
- `std::uint8_t getCount(void) const`  
  今回のタッチ情報数を取得。
- `void begin(m5gfx::LGFX_Device* gfx)`  
  対象の描画デバイスと関連付ける。
- `void end(void)`  
  タッチ処理を終了。
- `void setFlickThresh(std::uint16_t distance)`  
  フリック判定に使う移動距離を指定。
- `void setHoldThresh(std::uint16_t msec)`  
  長押し判定の時間をミリ秒で設定。
- `void update(std::uint32_t msec)`  
  指定時刻に接触点を更新。通常は本体のupdateから呼ばれる。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Touch_Class.hpp) · [ライセンス](../../m5-license.txt)
