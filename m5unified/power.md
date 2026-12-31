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

呼び出すときは `M5.Power.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `battery_presence_t getBatteryPresence(void)`
- `bool begin(void)`
- `bool canReport(charge_state_t state)`
- `bool getExtOutput(void)`
- `bool getGroveOutput(std::uint8_t channel)`
- `bool getUsbOutput(void)`
- `bool isCharging(void)`
- `bool setBatteryCharge(bool enable)`
- `bool setChargeCurrent(std::uint16_t max_mA, std::uint16_t* applied_mA = nullptr)`
- `bool setChargeVoltage(std::uint16_t max_mV, std::uint16_t* applied_mV = nullptr)`
- `bool setExtOutput(bool enable, ext_port_mask_t port_mask = (ext_port_mask_t)0xFF)`
- `bool setExtPortBusConfig(const ext_port_bus_t& config)`
- `bool setGroveOutput(std::uint8_t channel, bool enable)`
- `bool setUsbOutput(bool enable)`
- `bool setVibration(uint8_t level)`
- `bool timerSleep(const rtc_date_t& date, const rtc_time_t& time)`
- `bool timerSleep(const rtc_time_t& time)`
- `bool timerSleep(int seconds)`
- `charge_state_set_t getChargeStateCaps(void)`
- `charge_state_t getChargeState(void)`
- `float getExtCurrent(ext_port_mask_t port_mask)`
- `float getExtVoltage(ext_port_mask_t port_mask)`
- `int16_t getBatteryVoltage(void)`
- `int16_t getVBUSVoltage(void)`
- `int32_t getBatteryCurrent(void)`
- `pmic_t getType(void) const`
- `std::int32_t getBatteryLevel(void)`
- `std::uint8_t getChargeControlCaps(void)`
- `std::uint8_t getPowerOutputCaps(void)`
- `uint8_t getKeyState(void)`
- `void deepSleep(std::uint64_t micro_seconds = sleep_no_timer, bool touch_wakeup = true)`
- `void lightSleep(std::uint64_t micro_seconds = sleep_no_timer, bool touch_wakeup = true)`
- `void powerOff(void)`
- `void setExtPower(bool enable, ext_port_mask_t port_mask = (ext_port_mask_t)0xFF)`
- `void setLed(uint8_t brightness = 255)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/Power_Class.hpp) · [ライセンス](../../m5-license.txt)
