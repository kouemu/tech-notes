---
layout: default
title: "ブザー｜M5.Buzzer"
parent: m5unified
order: 13
summary: "短い通知音を鳴らして停止状態を確認する。"
keywords: "M5.Buzzer.tone M5.Buzzer.stop M5.Buzzer.isPlaying M5.Buzzer.isEnabled"
permalink: /m5unified/buzzer/
---

Buzzer 対応版・対応機種用です。tone の引数は Hz と ms です。長さを省略した場合は stop で終了します。isPlaying で発音中か確認できます。録音したPCMの再生には Speaker 対応機種を選びます。

## 記述例

```cpp
if (M5.Buzzer.isEnabled() && M5.BtnA.wasPressed())
  M5.Buzzer.tone(1000, 50);
```

## 公開メソッドの宣言

呼び出すときは `M5.Buzzer.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `bool isEnabled() const`  
  ブザーの有効状態を確認。
- `bool isPlaying() const`  
  発音中か確認。
- `bool tone(float frequency, uint32_t duration = UINT32_MAX)`  
  周波数と時間を指定して発音。
- `void stop()`  
  発音を止める。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Buzzer_Class.hpp) · [ライセンス](../../m5-license.txt)
