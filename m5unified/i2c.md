---
layout: default
title: "I²C通信｜M5.Ex_I2C"
parent: m5unified
order: 11
summary: "外部ポートの応答を確認し、レジスタ読み出しにつなげる。"
keywords: "M5.Ex_I2C.setPort M5.Ex_I2C.begin M5.Ex_I2C.begin M5.Ex_I2C.release M5.Ex_I2C.start M5.Ex_I2C.restart M5.Ex_I2C.stop M5.Ex_I2C.write M5.Ex_I2C.write M5.Ex_I2C.read M5.Ex_I2C.writeRegister M5.Ex_I2C.readRegister M5.Ex_I2C.writeRegister8 M5.Ex_I2C.readRegister8 M5.Ex_I2C.bitOn M5.Ex_I2C.bitOff M5.Ex_I2C.scanID M5.Ex_I2C.scanID M5.Ex_I2C.getPort M5.Ex_I2C.getSDA M5.Ex_I2C.getSCL M5.Ex_I2C.isEnabled"
permalink: /m5unified/i2c/
---

In_I2C は内蔵機器、Ex_I2C は外部機器向けです。scanID のアドレス版に7ビットアドレスと周波数 Hz を渡します。ACK は応答があったことだけを示します。機器の種類は識別レジスタなどで確認します。

readRegister では読み出し先バッファと長さを指定し、複数バイトの順序はデータシートに合わせます。書き込み前に、同じバスに同一アドレスの機器がないことを確認します。

## 記述例

```cpp
// setup の M5.begin 後。0x44 は例
if (M5.Ex_I2C.begin()) {
  bool found = M5.Ex_I2C.scanID((uint8_t)0x44, 100000);
  Serial.println(found ? "ACK" : "NACK");
}
```

## 公開メソッドの宣言

呼び出すときは `M5.Ex_I2C.` の後にメソッド名と引数を書きます。下記はヘッダーから抜粋した宣言です。関数名の直前が戻り値の型です。void は値を返しません。既定値は呼び出し時に省略できます。

- `bool begin(i2c_port_t port_num, int pin_sda, int pin_scl)`  
  設定済みまたは指定したバスを初期化。
- `bool begin(void)`  
  設定済みまたは指定したバスを初期化。
- `bool bitOff(std::uint8_t address, std::uint8_t reg, std::uint8_t data, std::uint32_t freq) const`  
  指定ビットを落とす。
- `bool bitOn(std::uint8_t address, std::uint8_t reg, std::uint8_t data, std::uint32_t freq) const`  
  指定ビットを立てる。
- `bool isEnabled(void) const`  
  バスの有効状態を確認。
- `bool read(std::uint8_t* result, std::size_t length, bool last_nack = false) const`  
  受信用配列に読み出す。
- `bool readRegister(std::uint8_t address, std::uint8_t reg, std::uint8_t* result, std::size_t length, std::uint32_t freq) const`  
  指定レジスタからデータを読む。
- `bool release(void) const`  
  バスを解放。
- `bool restart(std::uint8_t address, bool read, std::uint32_t freq) const`  
  反復開始条件を発行。
- `bool scanID(uint8_t addr, std::uint32_t freq = 100000) const`  
  アドレス応答の一覧または1件を調べる。
- `bool start(std::uint8_t address, bool read, std::uint32_t freq) const`  
  通信開始条件を発行。
- `bool stop(void) const`  
  停止条件を発行。
- `bool write(const std::uint8_t* data, std::size_t length) const`  
  バイトまたは配列を送信。
- `bool write(std::uint8_t data) const`  
  バイトまたは配列を送信。
- `bool writeRegister(std::uint8_t address, std::uint8_t reg, const std::uint8_t* data, std::size_t length, std::uint32_t freq) const`  
  指定レジスタへデータを書き込む。
- `bool writeRegister8(std::uint8_t address, std::uint8_t reg, std::uint8_t data, std::uint32_t freq) const`  
  レジスタへ1バイト書き込む。
- `i2c_port_t getPort(void) const`  
  ポート番号を取得。
- `int8_t getSCL(void) const`  
  クロック線のピン番号を取得。
- `int8_t getSDA(void) const`  
  データ線のピン番号を取得。
- `std::uint8_t readRegister8(std::uint8_t address, std::uint8_t reg, std::uint32_t freq) const`  
  レジスタから1バイト取得。
- `void scanID(bool* result, std::uint32_t freq = 100000) const`  
  アドレス応答の一覧または1件を調べる。
- `void setPort(i2c_port_t port_num, int pin_sda, int pin_scl)`  
  ポートとSDA・SCLピンを指定。

[公式ヘッダー（161dff3）](https://github.com/m5stack/M5Unified/blob/161dff312b44daf9ffc53d2522c5a26a935c63fd/src/utility/I2C_Class.hpp) · [ライセンス](../../m5-license.txt)
