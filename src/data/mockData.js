// src/data/mockData.js

// 1. Dữ liệu ảo cho danh sách bài viết (Sidebar & Search)
export const postsData = [
  {
    id: 1,
    title: "Tổng quan về thiết kế vi mạch IC",
    description: "Giới thiệu các khái niệm cơ bản trong quy trình thiết kế vi mạch bán dẫn (Semiconductor IC Design).",
    path: "/docs/tong-quan-vi-mach",
    category: "Semiconductor",
    slug: "tong-quan-vi-mach"
  },
  {
    id: 2,
    title: "Ứng dụng AI trong tự động hóa thiết kế điện tử (EDA)",
    description: "Cách trí tuệ nhân tạo đang tối ưu hóa quy trình bố trí và đi dây (Place and Route) trong thiết kế chip.",
    path: "/docs/ai-trong-eda",
    category: "AI",
    slug: "ai-trong-eda"
  },
  {
    id: 3,
    title: "Tối ưu hóa phần cứng cho Mạng Nơ-ron",
    description: "Các kỹ thuật lượng tử hóa (Quantization) và thiết kế bộ tăng tốc (Accelerator) cho AI trên FPGA.",
    path: "/docs/toi-uu-phan-cung-ai",
    category: "AI Hardware",
    slug: "toi-uu-phan-cung-ai"
  }
];

// 2. Dữ liệu ảo cho nội dung bài viết chi tiết (Markdown)
export const mockMarkdownContent = {
  "tong-quan-vi-mach": `
# Tổng quan về thiết kế vi mạch IC

Thiết kế vi mạch (IC Design) là quá trình tạo ra các mạch điện tử thu nhỏ trên một mảnh vật liệu bán dẫn.

## 1. Cấu trúc cơ bản của MOSFET
MOSFET bao gồm các cực: **Gate, Source, Drain, Body**. Đây là thành phần cốt lõi để xây dựng các cổng logic.

### 1.1 Nguyên lý hoạt động
Khi cấp một điện áp vào cực Gate, một kênh dẫn sẽ được tạo ra giữa Source và Drain, cho phép dòng điện chạy qua.

## 2. Quy trình thiết kế (Design Flow)
Quy trình thiết kế chuẩn bao gồm:
* Đặc tả kiến trúc (Architecture)
* Thiết kế Logic (RTL Design)
* Tổng hợp Logic (Synthesis)
* Bố trí và Đi dây (Place & Route)

## 3. Mã Verilog mẫu
Dưới đây là một mô-đun cổng AND cơ bản viết bằng Verilog:

\`\`\`verilog
module and_gate (
    input wire a,
    input wire b,
    output wire y
);
    // Phép toán AND logic
    assign y = a & b;
endmodule
\`\`\`
  `,

  "ai-trong-eda": `
# Ứng dụng AI trong tự động hóa thiết kế điện tử (EDA)

Các công cụ EDA truyền thống đòi hỏi rất nhiều thời gian chạy mô phỏng. Trí tuệ nhân tạo (AI) đang được áp dụng để tăng tốc quá trình này.

## 1. Tối ưu hóa Place & Route
Google đã sử dụng Học tăng cường (Reinforcement Learning) để tối ưu hóa việc sắp xếp các khối macro trên chip TPU của họ.

### 1.1 Thuật toán sử dụng
Mô hình coi không gian chip như một bàn cờ và các linh kiện là các quân cờ, mục tiêu là giảm thiểu chiều dài dây dẫn (wirelength) và tắc nghẽn (congestion).

## 2. Đoạn mã Python mô phỏng
Sử dụng thư viện TensorFlow để xây dựng một mạng nơ-ron dự đoán độ trễ:

\`\`\`python
import tensorflow as tf
from tensorflow.keras import layers

# Xây dựng mô hình tuần tự dự đoán Delay
model = tf.keras.Sequential([
    layers.Dense(64, activation='relu', input_shape=(10,)),
    layers.Dense(64, activation='relu'),
    layers.Dense(1) # Đầu ra là giá trị độ trễ dự đoán
])

model.compile(optimizer='adam', loss='mse')
\`\`\`
  `,

  "toi-uu-phan-cung-ai": `
# Tối ưu hóa phần cứng cho Mạng Nơ-ron

Việc triển khai các mô hình AI lớn lên phần cứng giới hạn (Edge Devices) yêu cầu các kỹ thuật tối ưu hóa đặc biệt.

## 1. Kỹ thuật Lượng tử hóa (Quantization)
Chuyển đổi trọng số từ \`Float32\` sang \`INT8\` giúp giảm 4 lần dung lượng bộ nhớ mà chỉ suy giảm rất ít độ chính xác.

## 2. Tính toán trên phần cứng (Hardware Accelerator)
Sử dụng mảng tâm thu (Systolic Array) để tăng tốc độ nhân ma trận.

\`\`\`cpp
// Mã C++ mô phỏng quá trình nhân ma trận cơ bản
void matrixMultiply(int A[][N], int B[][N], int C[][N]) {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            C[i][j] = 0;
            for (int k = 0; k < N; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
}
\`\`\`
  `
};
