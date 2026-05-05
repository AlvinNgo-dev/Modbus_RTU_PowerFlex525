# Modbus RTU Communication with PowerFlex 525

This repository demonstrates how to establish **Modbus RTU communication** with an Allen-Bradley PowerFlex 525 drive over RS485. It includes configuration, register mapping, and example implementation for controlling and monitoring the drive.

---

## 📌 Overview

The **PowerFlex 525** is a variable frequency drive (VFD) that supports **Modbus RTU communication via RS485**, allowing integration with PLCs, HMIs, and custom software systems.

This project provides:
- Communication setup (RS485 / Modbus RTU)
- Register mapping for control & monitoring
- Example logic for sending commands and reading data
- Practical implementation reference

---

## ⚙️ Features

- Start / Stop motor control  
- Forward / Reverse operation  
- Speed (frequency) control  
- Fault reset  
- Real-time monitoring:
  - Output frequency  
  - Current  
  - Voltage  
  - Drive status  

---

## 🧰 Hardware Requirements

- Allen-Bradley PowerFlex 525 VFD  
- RS485 communication interface  
- Controller / Master device:
  - PLC (MicroLogix, Micro850, etc.)
  - HMI
  - PC with USB-to-RS485 converter  
- RS485 cable (twisted pair recommended)  
- 120Ω termination resistor (recommended)  

---

## 🔌 Communication Setup

### PowerFlex 525 Parameters

| Parameter | Description           | Example |
|----------|----------------------|--------|
| P36      | Communication Control| Modbus RTU |
| C121     | Baud Rate            | 19200 |
| C122     | Parity               | Even |
| C123     | Node Address         | 1–247 |

### Serial Settings

- Baud rate: `19200`
- Data bits: `8`
- Parity: `Even`
- Stop bits: `1`
- Protocol: `Modbus RTU`

---

## 🧭 Modbus Register Map

### Control Registers

| Function          | Address (Dec) | Description                  |
|------------------|--------------|------------------------------|
| Logic Command    | 8192 / 8193* | Start / Stop / Direction     |
| Speed Reference  | 8193 / 8194* | Frequency setpoint           |

> ⚠️ Address offset depends on master (0-based or 1-based addressing)

### Monitoring Registers

| Parameter         | Address |
|------------------|--------|
| Drive Status     | 8448   |
| Output Frequency | 8449   |
| Output Current   | 8452   |
| Output Voltage   | 8454   |

---

## 🎮 Control Commands

| Command        | Value |
|---------------|------|
| Stop          | 1    |
| Forward Run   | 18   |
| Reverse Run   | 34   |
| Fault Reset   | 8    |

---

## 🧠 Example Logic (Pseudo Code)

```pseudo
IF Start_Button THEN
    Speed_Reference = 2400   // Example: 30 Hz
    Logic_Command = 1        // Start
ELSE
    Logic_Command = 2        // Stop
    Speed_Reference = 0
END_IF
