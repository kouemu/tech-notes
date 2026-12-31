---
layout: default
title: "加速度と角速度｜M5.Imu"
parent: m5unified
order: 6
summary: "3軸の測定値を取得し、傾きと回転を区別する。"
keywords: "M5.Imu.begin M5.Imu.init M5.Imu.sleep M5.Imu.setClock M5.Imu.update M5.Imu.getImuData M5.Imu.getImuData M5.Imu.setAxisOrder M5.Imu.setAxisOrderRightHanded M5.Imu.setAxisOrderLeftHanded M5.Imu.getAccel M5.Imu.getGyro M5.Imu.getMag M5.Imu.getAccelData M5.Imu.getGyroData M5.Imu.getGyroMag M5.Imu.getTemp M5.Imu.isEnabled M5.Imu.getType M5.Imu.setINTPinActiveLogic M5.Imu.setCalibration M5.Imu.saveOffsetToNVS M5.Imu.loadOffsetFromNVS M5.Imu.clearOffsetData M5.Imu.setOffsetData M5.Imu.getOffsetData M5.Imu.getRawData M5.Imu.getImuInstancePtr"
permalink: /m5unified/imu/
---

getAccel は重力を含む加速度を g、getGyro は角速度を度毎秒で取り出します。3個の float のアドレスを渡し、成功したときだけ利用します。机に静置したとき、加速度の合成値がおよそ1、角速度がおよそ0になることを確認します。

MIDIの打撃検出ならピーク通過後の再検出を防ぐため、発音と再待機で異なるしきい値を使います。向きが違う機種は setAxisOrder で軸をそろえます。複数センサーをまとめて扱う場合は Imu.update の結果と getImuData を組み合わせます。

## 記述例

```cpp
float ax, ay, az, gx, gy, gz;
if (M5.Imu.isEnabled() &&
    M5.Imu.getAccel(&ax, &ay, &az) &&
    M5.Imu.getGyro(&gx, &gy, &gz)) {
  Serial.printf("%.3f g, %.1f deg/s\n", az, gz);
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Imu.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `IMU_Base* getImuInstancePtr(int idx) const`  
  下位ドライバーへのポインターを取得。
- `bool begin(I2C_Class* i2c = nullptr, board_t board = board_t::board_unknown)`  
  IMUを初期化。
- `bool getAccel(float* ax, float* ay, float* az)`  
  3軸加速度を出力。
- `bool getAccelData(float* ax, float* ay, float* az)`  
  加速度を取得する互換メソッド。
- `bool getGyro(float* gx, float* gy, float* gz)`  
  3軸角速度を出力。
- `bool getGyroData(float* gx, float* gy, float* gz)`  
  角速度を取得する互換メソッド。
- `bool getGyroMag(float* mx, float* my, float* mz)`  
  getMagを呼ぶ互換メソッド。出力は磁気データ。
- `bool getMag(float* mx, float* my, float* mz)`  
  3軸磁気データを出力。
- `bool getTemp(float *t)`  
  温度を取得。
- `bool init(I2C_Class* i2c = nullptr)`  
  I²Cを指定して初期化。
- `bool isEnabled(void) const`  
  センサーの有効状態を確認。
- `bool loadOffsetFromNVS(void)`  
  保存した補正値を読み込む。
- `bool saveOffsetToNVS(void)`  
  補正値を不揮発領域へ保存。
- `bool setAxisOrder(axis_t axis0, axis_t axis1, axis_t axis2)`  
  3軸の対応関係を設定。
- `bool setAxisOrderLeftHanded(axis_t axis0, axis_t axis1)`  
  左手座標系で軸順を指定。
- `bool setAxisOrderRightHanded(axis_t axis0, axis_t axis1)`  
  右手座標系で軸順を指定。
- `bool setINTPinActiveLogic(bool level)`  
  割り込み信号のアクティブレベルを設定。
- `bool sleep(void)`  
  センサーを休止。
- `const imu_data_t& getImuData(void)`  
  測定値を構造体へ取得。
- `imu_t getType(void) const`  
  搭載センサーの種別を取得。
- `int16_t getRawData(size_t index)`  
  指定番号の生データを取得。
- `int32_t getOffsetData(size_t index)`  
  指定番号の補正値を読む。
- `sensor_mask_t update(void)`  
  センサーを更新し更新対象のマスクを返す。
- `void clearOffsetData(void)`  
  補正データをリセット。
- `void getImuData(imu_data_t* imu_data)`  
  測定値を構造体へ取得。
- `void setCalibration(uint8_t accel_strength, uint8_t gyro_strength, uint8_t mag_strength)`  
  加速度・角速度・磁気の校正強度を設定。
- `void setClock(std::uint32_t freq)`  
  通信クロックを設定。
- `void setOffsetData(size_t index, int32_t value)`  
  番号を指定して補正値を設定。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/IMU_Class.hpp) · [ライセンス](../../m5-license.txt)
