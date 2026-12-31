---
layout: default
title: "スピーカー再生｜M5.Speaker"
parent: m5unified
order: 8
summary: "周波数、時間、音量を別々に指定する。"
keywords: "M5.Speaker.config M5.Speaker.config M5.Speaker.begin M5.Speaker.end M5.Speaker.isRunning M5.Speaker.isEnabled M5.Speaker.isPlaying M5.Speaker.isPlaying M5.Speaker.getPlayingChannels M5.Speaker.setBufferReleaseCallback M5.Speaker.setVolume M5.Speaker.getVolume M5.Speaker.setAllChannelVolume M5.Speaker.setChannelVolume M5.Speaker.getChannelVolume M5.Speaker.stop M5.Speaker.stop M5.Speaker.tone M5.Speaker.tone M5.Speaker.playRaw M5.Speaker.playRaw M5.Speaker.playRaw M5.Speaker.playWav"
permalink: /m5unified/speaker/
---

tone の先頭は周波数 Hz、次は継続時間 ms です。例は880 Hzの確認音を80 ms鳴らします。音量は0〜255です。isPlaying で再生状態を確認し、stop で停止できます。

playRaw にはPCM配列、要素数、サンプルレートなどを渡します。16ビット配列の要素数は sizeof(buf) / sizeof(buf[0]) です。再生が終わるまで配列を破棄したり上書きしたりしないでください。WAVヘッダー付きデータには playWav を使います。

## 記述例

```cpp
if (M5.BtnA.wasPressed() && M5.Speaker.isEnabled()) {
  M5.Speaker.setVolume(32);
  if (!M5.Speaker.tone(880, 80)) Serial.println("busy");
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Speaker.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `bool begin(void)`
- `bool isEnabled(void) const`
- `bool isPlaying(void) const volatile`
- `bool isRunning(void) const`
- `bool playRaw(const int16_t* raw_data, size_t array_len, uint32_t sample_rate = 44100, bool stereo = false, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`
- `bool playRaw(const int8_t* raw_data, size_t array_len, uint32_t sample_rate = 44100, bool stereo = false, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`
- `bool playRaw(const uint8_t* raw_data, size_t array_len, uint32_t sample_rate = 44100, bool stereo = false, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`
- `bool playWav(const uint8_t* wav_data, size_t data_len = ~0u, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`
- `bool tone(float frequency, uint32_t duration = UINT32_MAX, int channel = -1, bool stop_current_sound = true)`
- `bool tone(float frequency, uint32_t duration, int channel, bool stop_current_sound, const uint8_t* raw_data, size_t array_len, bool stereo = false)`
- `size_t getPlayingChannels(void) const volatile`
- `size_t isPlaying(uint8_t channel) const volatile`
- `speaker_config_t config(void) const`
- `uint8_t getChannelVolume(uint8_t channel) const`
- `uint8_t getVolume(void) const`
- `void config(const speaker_config_t& cfg)`
- `void end(void)`
- `void setAllChannelVolume(uint8_t volume)`
- `void setBufferReleaseCallback(void* args, void (*func)(void* args, const void* data, uint8_t channel))`
- `void setChannelVolume(uint8_t channel, uint8_t volume)`
- `void setVolume(uint8_t master_volume)`
- `void stop(uint8_t channel)`
- `void stop(void)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Speaker_Class.hpp) · [ライセンス](../../m5-license.txt)
