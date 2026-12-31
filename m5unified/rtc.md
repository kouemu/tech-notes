---
layout: default
title: "RTCと時刻｜M5.Rtc"
parent: m5unified
order: 7
summary: "日付と時刻を一緒に読み、取得失敗を分ける。"
keywords: "M5.Rtc.begin M5.Rtc.init M5.Rtc.isEnabled M5.Rtc.getRtcInstancePtr M5.Rtc.getDateTime M5.Rtc.getDateTime M5.Rtc.getDate M5.Rtc.getTime M5.Rtc.setDateTime M5.Rtc.setDateTime M5.Rtc.setDateTime M5.Rtc.setDateTime M5.Rtc.setDate M5.Rtc.setDate M5.Rtc.setTime M5.Rtc.setTime M5.Rtc.getVoltLow M5.Rtc.setTimerIRQ M5.Rtc.hasTimerIRQ M5.Rtc.canSetAlarm M5.Rtc.setAlarmIRQ M5.Rtc.setAlarmIRQ M5.Rtc.setAlarmIRQ M5.Rtc.setAlarmIRQ M5.Rtc.setSystemTimeFromRtc M5.Rtc.getIRQstatus M5.Rtc.clearIRQ M5.Rtc.disableIRQ M5.Rtc.getTime M5.Rtc.getDate M5.Rtc.getDateTime"
permalink: /m5unified/rtc/
---

日付と時刻を別々に読むと、深夜0時をまたいだときに整合しないことがあります。getDateTime のポインタ版で成否を取得します。getVoltLow が低電圧を示す場合は時刻が保持されたか確認します。

RTCを日本時間で管理するかUTCで管理するか、保存時に統一します。setDateTime はRTCに書き込み、setSystemTimeFromRtc はRTCからシステム側に反映する方向です。

## 記述例

```cpp
m5::rtc_datetime_t dt{};
if (M5.Rtc.isEnabled() && M5.Rtc.getDateTime(&dt)) {
  Serial.printf("%04d-%02d-%02d %02d:%02d:%02d\n",
    dt.date.year, dt.date.month, dt.date.date,
    dt.time.hours, dt.time.minutes, dt.time.seconds);
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Rtc.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。型名の前は戻り値ではなく修飾子の場合があります。既定値は呼び出し時に省略できます。

- `RTC_Base* getRtcInstancePtr(void) const`
- `bool begin(I2C_Class* i2c = nullptr, board_t board = board_t::board_unknown)`
- `bool canSetAlarm(const rtc_date_t* date, const rtc_time_t* time) const`
- `bool clearIRQ(void)`
- `bool disableIRQ(void)`
- `bool getDate(rtc_date_t* date) const`
- `bool getDateTime(rtc_date_t* date, rtc_time_t* time) const`
- `bool getDateTime(rtc_datetime_t* datetime) const`
- `bool getIRQstatus(void)`
- `bool getTime(rtc_time_t* time) const`
- `bool getVoltLow(void)`
- `bool hasTimerIRQ(void) const`
- `bool init(I2C_Class* i2c = nullptr)`
- `bool isEnabled(void) const`
- `bool setAlarmIRQ(const rtc_date_t &date, const rtc_time_t &time)`
- `bool setAlarmIRQ(const rtc_date_t* date, const rtc_time_t* time)`
- `bool setAlarmIRQ(const rtc_time_t &time)`
- `bool setAlarmIRQ(const tm* datetime)`
- `bool setDate(const rtc_date_t& date)`
- `bool setDate(const rtc_date_t* date)`
- `bool setDateTime(const rtc_date_t* date, const rtc_time_t* time)`
- `bool setDateTime(const rtc_datetime_t& datetime)`
- `bool setDateTime(const rtc_datetime_t* datetime)`
- `bool setDateTime(const tm* datetime)`
- `bool setTime(const rtc_time_t& time)`
- `bool setTime(const rtc_time_t* time)`
- `bool setTimerIRQ(std::uint32_t timer_msec, std::uint32_t* applied_msec = nullptr)`
- `rtc_date_t getDate(void) const`
- `rtc_datetime_t getDateTime(void) const`
- `rtc_time_t getTime(void) const`
- `void setSystemTimeFromRtc(struct timezone* tz = nullptr)`

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/RTC_Class.hpp) · [ライセンス](../../m5-license.txt)
