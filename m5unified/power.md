---
layout: default
title: "電源とバッテリー｜M5.Power"
parent: m5unified
order: 5
summary: "残量の取得と、スリープ時間の単位を確認する。"
keywords: "M5.Power.begin M5.Power.setExtOutput M5.Power.setExtPower M5.Power.getExtOutput M5.Power.setGroveOutput M5.Power.getGroveOutput M5.Power.setUsbOutput M5.Power.getUsbOutput M5.Power.setLed M5.Power.powerOff M5.Power.timerSleep M5.Power.timerSleep M5.Power.timerSleep M5.Power.deepSleep M5.Power.lightSleep M5.Power.getBatteryLevel M5.Power.setBatteryCharge M5.Power.setChargeCurrent M5.Power.setChargeVoltage M5.Power.getChargeControlCaps M5.Power.getChargeState M5.Power.getChargeStateCaps M5.Power.canReport M5.Power.isCharging M5.Power.getBatteryPresence M5.Power.getVBUSVoltage M5.Power.getBatteryVoltage M5.Power.getBatteryCurrent M5.Power.getExtVoltage M5.Power.getExtCurrent M5.Power.getKeyState M5.Power.setExtPortBusConfig M5.Power.setVibration M5.Power.getPowerOutputCaps M5.Power.getType"
permalink: /m5unified/power/
---

残量は推定値です。外部給電だけの機種では電池の有無や計測対応を先に確認します。getBatteryVoltage は電池側、getVBUSVoltage は給電側の電圧です。この版の isCharging は bool です。詳細な判定には getChargeState と canReport を使います。

lightSleep と deepSleep の時間はマイクロ秒です。例えば5秒は 5000000ULL です。復帰方法と対応機種を確認してから使います。ディープスリープ後に残す値は事前に保存し、起動処理を再実行できる設計にします。

## 記述例

```cpp
static uint32_t last = 0;
if (millis() - last >= 5000) {
  last = millis();
  int level = M5.Power.getBatteryLevel();
  if (level >= 0 && level <= 100)
    Serial.printf("Battery: %d%%\n", level);
  else Serial.println("Battery: N/A");
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Power.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `battery_presence_t getBatteryPresence(void)`  
  バッテリー接続の判定結果を取得。
- `bool begin(void)`  
  電源管理機能を初期化。
- `bool canReport(charge_state_t state)`  
  指定した充電状態を判別できるか確認。
- `bool getExtOutput(void)`  
  外部給電の状態を取得。
- `bool getGroveOutput(std::uint8_t channel)`  
  Groveチャンネルの給電状態を取得。
- `bool getUsbOutput(void)`  
  USB出力の状態を取得。
- `bool isCharging(void)`  
  充電中かを真偽値で返す。
- `bool setBatteryCharge(bool enable)`  
  充電機能の有効・無効を設定。
- `bool setChargeCurrent(std::uint16_t max_mA, std::uint16_t* applied_mA = nullptr)`  
  充電電流の上限をmAで指定。電池と基板の仕様を要確認。
- `bool setChargeVoltage(std::uint16_t max_mV, std::uint16_t* applied_mV = nullptr)`  
  充電電圧をmVで指定。電池と基板の仕様を要確認。
- `bool setExtOutput(bool enable, ext_port_mask_t port_mask = (ext_port_mask_t)0xFF)`  
  マスクで選んだ外部ポートの給電を切り替える。
- `bool setExtPortBusConfig(const ext_port_bus_t& config)`  
  外部ポートのバス構成を設定。
- `bool setGroveOutput(std::uint8_t channel, bool enable)`  
  Groveチャンネルの給電を切り替える。
- `bool setUsbOutput(bool enable)`  
  USB出力の給電を切り替える。
- `bool setVibration(uint8_t level)`  
  対応機種の振動を制御。
- `bool timerSleep(const rtc_date_t& date, const rtc_time_t& time)`  
  秒数またはRTCの日時を指定して休止。
- `bool timerSleep(const rtc_time_t& time)`  
  秒数またはRTCの日時を指定して休止。
- `bool timerSleep(int seconds)`  
  秒数またはRTCの日時を指定して休止。
- `charge_state_set_t getChargeStateCaps(void)`  
  取得できる充電状態の集合を返す。
- `charge_state_t getChargeState(void)`  
  充電の状態を列挙値で返す。
- `float getExtCurrent(ext_port_mask_t port_mask)`  
  指定した外部ポートの電流を取得。
- `float getExtVoltage(ext_port_mask_t port_mask)`  
  指定した外部ポートの電圧を取得。
- `int16_t getBatteryVoltage(void)`  
  電池電圧を取得。
- `int16_t getVBUSVoltage(void)`  
  バス電圧を取得。
- `int32_t getBatteryCurrent(void)`  
  電池電流を取得。非対応で0の場合あり。
- `pmic_t getType(void) const`  
  電源管理デバイスの種別を取得。
- `std::int32_t getBatteryLevel(void)`  
  推定残量を百分率で取得。
- `std::uint8_t getChargeControlCaps(void)`  
  充電制御で設定可能な項目を取得。
- `std::uint8_t getPowerOutputCaps(void)`  
  電源出力の対応機能を取得。
- `uint8_t getKeyState(void)`  
  電源キーの状態を読み取る。
- `void deepSleep(std::uint64_t micro_seconds = sleep_no_timer, bool touch_wakeup = true)`  
  深い休止に移行。タイマー単位はマイクロ秒。
- `void lightSleep(std::uint64_t micro_seconds = sleep_no_timer, bool touch_wakeup = true)`  
  軽い休止に移行。タイマー単位はマイクロ秒。
- `void powerOff(void)`  
  本体の電源停止を要求。
- `void setExtPower(bool enable, ext_port_mask_t port_mask = (ext_port_mask_t)0xFF)`  
  外部給電の切り替え。戻り値なし。
- `void setLed(uint8_t brightness = 255)`  
  電源系LEDの明るさを指定。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Power_Class.hpp) · [ライセンス](../../m5-license.txt)
