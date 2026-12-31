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

呼び出すときは `M5.Log.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `bool getEnableColor(log_target_t target) const`
- `esp_log_level_t getLogLevel(log_target_t target) const`
- `static const char* pathToFileName(const char * path)`
- `void dump(const void* addr, uint32_t len, esp_log_level_t level = esp_log_level_t::ESP_LOG_NONE)`
- `void print(const char* string)`
- `void printf(const char* format, ...)`
- `void println(const char* string)`
- `void println(void)`
- `void setCallback(std::function<void(esp_log_level_t log_level, bool use_color, const char* log_text)> function)`
- `void setDisplay(M5GFX& target)`
- `void setDisplay(M5GFX* target)`
- `void setEnableColor(log_target_t target, bool enable)`
- `void setLogLevel(log_target_t target, esp_log_level_t level)`
- `void setSuffix(log_target_t target, const char* suffix)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Log_Class.hpp) · [ライセンス](../../m5-license.txt)
