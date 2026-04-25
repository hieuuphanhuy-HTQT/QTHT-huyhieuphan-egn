# Cơ bản về Thiết kế Vi mạch CMOS

Đây là tài liệu tổng quan về MOSFET.

## 1. Cấu trúc cơ bản
MOSFET bao gồm các cực: **Gate, Source, Drain, Body**.

## 2. Đoạn mã Verilog mẫu
```verilog
module and_gate (
    input a, b,
    output y
);
    assign y = a & b;
endmodule