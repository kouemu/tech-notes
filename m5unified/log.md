---
layout: default
title: "ログ出力｜M5.Log"
parent: m5unified
order: 10
summary: "文字列と書式付きの値を出し分ける。"
keywords: "M5.Log.printf M5.Log.print M5.Log.println M5.Log.println M5.Log.setEnableColor M5.Log.getEnableColor M5.Log.setLogLevel M5.Log.getLogLevel M5.Log.setSuffix M5.Log.setCallback M5.Log.setDisplay M5.Log.setDisplay M5.Log.dump M5.Log.pathToFileName"
permalink: /m5unified/log/
---

print は末尾をそのまま、println は改行付きで出力します。printf の書式指定と値の型をそろえます。外部の文字列は printf("%s", text) のようにデータとして渡します。setLogLevel で出力先ごとのログレベルを調整できます。高速なループでは出力周期を制限して入力処理への影響を抑えます。

## 記述例

```cpp
M5.Log.println("ready");
M5.Log.printf("t=%lu ms\n", (unsigned long)millis());
```

## 公開メソッドの宣言

呼び出すときは `M5.Log.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `bool getEnableColor(log_target_t target) const`  
  色付けの設定を取得。
- `esp_log_level_t getLogLevel(log_target_t target) const`  
  ログレベルを取得。
- `static const char* pathToFileName(const char * path)`  
  パスからファイル名を取り出す。
- `void dump(const void* addr, uint32_t len, esp_log_level_t level = esp_log_level_t::ESP_LOG_NONE)`  
  データをダンプ表示。
- `void print(const char* string)`  
  文字列を出力。
- `void printf(const char* format, ...)`  
  書式に従って値を出力。
- `void println(const char* string)`  
  改行付きで出力。
- `void println(void)`  
  改行付きで出力。
- `void setCallback(std::function<void(esp_log_level_t log_level, bool use_color, const char* log_text)> function)`  
  独自のログ受信関数を登録。
- `void setDisplay(M5GFX& target)`  
  表示先の描画デバイスを設定。
- `void setDisplay(M5GFX* target)`  
  表示先の描画デバイスを設定。
- `void setEnableColor(log_target_t target, bool enable)`  
  出力先の色付けを設定。
- `void setLogLevel(log_target_t target, esp_log_level_t level)`  
  出力先のログレベルを設定。
- `void setSuffix(log_target_t target, const char* suffix)`  
  ログの末尾に付ける文字列を設定。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Log_Class.hpp) · [ライセンス](../../m5-license.txt)
