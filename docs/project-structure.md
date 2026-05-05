rms/
├── backend/                # Spring Boot Application
├── frontend/               # React (Vite) Application
├── docs/                   # Tài liệu (lưu file .md specs vào đây)
├── docker-compose.yml      # File để chạy Database PostgreSQL nhanh
└── README.md

backend/
├── src/
│   ├── main/
│   │   ├── java/com/rms/
│   │   │   ├── config/             # Cấu hình hệ thống
│   │   │   │   ├── SecurityConfig.java  # JWT, CORS, Role-based access
│   │   │   │   └── SwaggerConfig.java   # API Documentation
│   │   │   │
│   │   │   ├── controller/         # API Endpoint (Nhận request)
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── TransactionController.java
│   │   │   │   ├── PartnerController.java
│   │   │   │   └── ReportController.java
│   │   │   │
│   │   │   ├── dto/                # Data Transfer Object (Quan trọng!)
│   │   │   │   ├── request/        # Dữ liệu từ FE gửi lên (CreateTransRequest...)
│   │   │   │   └── response/       # Dữ liệu trả về (DailyRevenueDTO...)
│   │   │   │
│   │   │   ├── entity/             # Database Models (JPA Entities)
│   │   │   │   ├── Branch.java
│   │   │   │   ├── User.java
│   │   │   │   ├── Partner.java    # Khách hàng & NCC
│   │   │   │   ├── Transaction.java
│   │   │   │   └── ShiftClosing.java
│   │   │   │
│   │   │   ├── repository/         # Tương tác Database
│   │   │   │   ├── TransactionRepository.java
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── service/            # Business Logic (Xử lý tiền nong ở đây)
│   │   │   │   ├── impl/           # Implementation chi tiết
│   │   │   │   │   └── TransactionServiceImpl.java (Logic cộng/trừ nợ nằm ở đây)
│   │   │   │   ├── TransactionService.java
│   │   │   │   └── DebtService.java
│   │   │   │
│   │   │   └── util/               # Các hàm tiện ích
│   │   │       └── MoneyUtils.java # Xử lý làm tròn số BigDecimal an toàn
│   │   │
│   │   └── resources/
│   │       └── application.yml     # Config DB, Port, JWT Secret
│   └── test/                       # Unit Test (Rất cần cho logic tiền nong)
└── pom.xml


frontend/
├── public/
├── src/
│   ├── api/                    # Cấu hình gọi Server
│   │   ├── axiosClient.js      # Config Header Token, Timeout
│   │   └── endpoints.js        # List các đường dẫn API
│   │
│   ├── assets/                 # Images, Fonts
│   │
│   ├── components/             # Các thành phần tái sử dụng
│   │   ├── common/             # UI cơ bản
│   │   │   ├── MoneyInput.jsx  # Input tự động format 1,000,000
│   │   │   ├── StatusBadge.jsx # Hiển thị trạng thái Nợ/Đã trả
│   │   │   └── Loading.jsx
│   │   ├── layout/             # Khung trang web
│   │   │   ├── AdminLayout.jsx # Có Sidebar bên trái (cho Desktop)
│   │   │   └── MobileLayout.jsx# Có Bottom Navigation (cho Staff/Owner)
│   │
│   ├── features/               # Chia code theo chức năng nghiệp vụ (Dễ bảo trì)
│   │   ├── auth/               # Login, Forgot Password
│   │   ├── pos/                # Màn hình nhập doanh thu (Mobile)
│   │   ├── debt/               # Quản lý công nợ
│   │   │   ├── DebtList.jsx
│   │   │   └── DebtDetailModal.jsx
│   │   └── reports/            # Dashboard & Biểu đồ (Desktop)
│   │
│   ├── hooks/                  # Custom Hooks
│   │   ├── useAuth.js
│   │   └── useMoneyFormat.js
│   │
│   ├── store/                  # Quản lý State (Redux Toolkit)
│   │   ├── slices/
│   │   │   ├── authSlice.js
│   │   │   └── transactionSlice.js
│   │   └── index.js
│   │
│   ├── utils/                  # Hàm hỗ trợ
│   │   ├── currency.js         # Format VND
│   │   └── datetime.js         # Format DD/MM/YYYY
│   │
│   ├── App.jsx                 # Routing chính
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js