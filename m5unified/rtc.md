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

呼び出すときは `M5.Rtc.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `RTC_Base* getRtcInstancePtr(void) const`  
  RTCドライバーへのポインターを取得。
- `bool begin(I2C_Class* i2c = nullptr, board_t board = board_t::board_unknown)`  
  RTCを初期化。
- `bool canSetAlarm(const rtc_date_t* date, const rtc_time_t* time) const`  
  指定したアラーム条件を設定できるか調べる。
- `bool clearIRQ(void)`  
  割り込みフラグを消去。
- `bool disableIRQ(void)`  
  割り込みを無効化。
- `bool getDate(rtc_date_t* date) const`  
  日付のみを読み出す。
- `bool getDateTime(rtc_date_t* date, rtc_time_t* time) const`  
  日付と時刻を読み出す。
- `bool getDateTime(rtc_datetime_t* datetime) const`  
  日付と時刻を読み出す。
- `bool getIRQstatus(void)`  
  割り込み状態を取得。
- `bool getTime(rtc_time_t* time) const`  
  時刻のみを読み出す。
- `bool getVoltLow(void)`  
  電圧低下フラグを確認。
- `bool hasTimerIRQ(void) const`  
  タイマー割り込みへの対応を確認。
- `bool init(I2C_Class* i2c = nullptr)`  
  I²Cを指定して初期化。
- `bool isEnabled(void) const`  
  RTCが有効か確認。
- `bool setAlarmIRQ(const rtc_date_t &date, const rtc_time_t &time)`  
  指定日時などにアラーム割り込みを設定。
- `bool setAlarmIRQ(const rtc_date_t* date, const rtc_time_t* time)`  
  指定日時などにアラーム割り込みを設定。
- `bool setAlarmIRQ(const rtc_time_t &time)`  
  指定日時などにアラーム割り込みを設定。
- `bool setAlarmIRQ(const tm* datetime)`  
  指定日時などにアラーム割り込みを設定。
- `bool setDate(const rtc_date_t& date)`  
  日付を設定。
- `bool setDate(const rtc_date_t* date)`  
  日付を設定。
- `bool setDateTime(const rtc_date_t* date, const rtc_time_t* time)`  
  日付と時刻をRTCへ設定。
- `bool setDateTime(const rtc_datetime_t& datetime)`  
  日付と時刻をRTCへ設定。
- `bool setDateTime(const rtc_datetime_t* datetime)`  
  日付と時刻をRTCへ設定。
- `bool setDateTime(const tm* datetime)`  
  日付と時刻をRTCへ設定。
- `bool setTime(const rtc_time_t& time)`  
  時刻を設定。
- `bool setTime(const rtc_time_t* time)`  
  時刻を設定。
- `bool setTimerIRQ(std::uint32_t timer_msec, std::uint32_t* applied_msec = nullptr)`  
  タイマー割り込みを設定。
- `rtc_date_t getDate(void) const`  
  日付のみを読み出す。
- `rtc_datetime_t getDateTime(void) const`  
  日付と時刻を読み出す。
- `rtc_time_t getTime(void) const`  
  時刻のみを読み出す。
- `void setSystemTimeFromRtc(struct timezone* tz = nullptr)`  
  RTCの日時をシステム時計に反映。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/RTC_Class.hpp) · [ライセンス](../../m5-license.txt)
