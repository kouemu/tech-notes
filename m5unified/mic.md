---
layout: default
title: "マイク録音｜M5.Mic"
parent: m5unified
order: 9
summary: "録音要求の受理とデータの完成を分けて扱う。"
keywords: "M5.Mic.config M5.Mic.config M5.Mic.begin M5.Mic.end M5.Mic.isRunning M5.Mic.isEnabled M5.Mic.isEnabled M5.Mic.isRecording M5.Mic.setBufferReleaseCallback M5.Mic.setSampleRate M5.Mic.record M5.Mic.record M5.Mic.record M5.Mic.record"
permalink: /m5unified/mic/
---

16 kHz、モノラル、1600サンプルで約100 msの録音です。record の true は要求が受け付けられたことを示します。isRecording が0になってからピークを求めます。この例は他の録音処理がない前提です。

録音できない場合は本体のマイク搭載状況と、スピーカーとのI²S共有を確認します。排他利用の機種では再生を終了してから Mic.begin を呼び、成否を調べます。

## 記述例

```cpp
static int16_t pcm[1600];
static bool pending = false;
if (pending && !M5.Mic.isRecording()) {
  pending = false;
  int peak = 0;
  for (int v : pcm) if (abs(v) > peak) peak = abs(v);
  Serial.printf("peak=%d\n", peak);
}
if (!pending && M5.BtnA.wasPressed() && M5.Mic.isEnabled())
  pending = M5.Mic.record(pcm, 1600, 16000);
```

## 公開メソッドの宣言

呼び出すときは `M5.Mic.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `bool begin(void)`
- `bool isEnabled(void) const`
- `bool isRunning(void) const`
- `bool record(int16_t* rec_data, size_t array_len)`
- `bool record(int16_t* rec_data, size_t array_len, uint32_t sample_rate, bool stereo = false)`
- `bool record(uint8_t* rec_data, size_t array_len)`
- `bool record(uint8_t* rec_data, size_t array_len, uint32_t sample_rate, bool stereo = false)`
- `mic_config_t config(void) const`
- `size_t isRecording(void) const volatile`
- `void config(const mic_config_t& cfg)`
- `void end(void)`
- `void setBufferReleaseCallback(void* args, void (*func)(void* args, void* data, size_t length))`
- `void setSampleRate(uint32_t sample_rate)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Mic_Class.hpp) · [ライセンス](../../m5-license.txt)
