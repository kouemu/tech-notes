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

呼び出すときは `M5.Speaker.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `bool begin(void)`  
  再生処理を開始。
- `bool isEnabled(void) const`  
  再生機能の有効状態を確認。
- `bool isPlaying(void) const volatile`  
  全体の再生有無または指定チャンネルの使用スロット数を取得。
- `bool isRunning(void) const`  
  処理の稼働状態を確認。
- `bool playRaw(const int16_t* raw_data, size_t array_len, uint32_t sample_rate = 44100, bool stereo = false, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`  
  PCM配列を再生。長さは要素数。
- `bool playRaw(const int8_t* raw_data, size_t array_len, uint32_t sample_rate = 44100, bool stereo = false, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`  
  PCM配列を再生。長さは要素数。
- `bool playRaw(const uint8_t* raw_data, size_t array_len, uint32_t sample_rate = 44100, bool stereo = false, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`  
  PCM配列を再生。長さは要素数。
- `bool playWav(const uint8_t* wav_data, size_t data_len = ~0u, uint32_t repeat = 1, int channel = -1, bool stop_current_sound = false)`  
  WAV形式のメモリデータを再生。
- `bool tone(float frequency, uint32_t duration = UINT32_MAX, int channel = -1, bool stop_current_sound = true)`  
  指定周波数と長さで発音。
- `bool tone(float frequency, uint32_t duration, int channel, bool stop_current_sound, const uint8_t* raw_data, size_t array_len, bool stereo = false)`  
  指定周波数と長さで発音。
- `size_t getPlayingChannels(void) const volatile`  
  再生中のチャンネル数を取得。
- `size_t isPlaying(uint8_t channel) const volatile`  
  全体の再生有無または指定チャンネルの使用スロット数を取得。
- `speaker_config_t config(void) const`  
  引数なしで設定取得、設定を渡すと変更。
- `uint8_t getChannelVolume(uint8_t channel) const`  
  指定チャンネルの音量を取得。
- `uint8_t getVolume(void) const`  
  全体の音量を取得。
- `void config(const speaker_config_t& cfg)`  
  引数なしで設定取得、設定を渡すと変更。
- `void end(void)`  
  再生処理を終了。
- `void setAllChannelVolume(uint8_t volume)`  
  全チャンネルの個別音量を一括設定。
- `void setBufferReleaseCallback(void* args, void (*func)(void* args, const void* data, uint8_t channel))`  
  バッファを再利用できる時点で呼ぶ関数を登録。
- `void setChannelVolume(uint8_t channel, uint8_t volume)`  
  指定チャンネルの音量を設定。
- `void setVolume(uint8_t master_volume)`  
  全体の音量を設定。
- `void stop(uint8_t channel)`  
  全体または指定チャンネルの再生を停止。
- `void stop(void)`  
  全体または指定チャンネルの再生を停止。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Speaker_Class.hpp) · [ライセンス](../../m5-license.txt)
