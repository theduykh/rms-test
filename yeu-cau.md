# PRODUCT SPECIFICATION: HỆ THỐNG QUẢN LÝ DOANH THU & CÔNG NỢ CHUỖI F&B
**Version:** 1.0
**Tech Stack:** Java (Backend), React (Frontend - Web/Mobile)
**Scope:** Internal Use Only (No 3rd-party integrations)

---

## I. TỔNG QUAN DỰ ÁN (PROJECT OVERVIEW)
Xây dựng hệ thống quản lý tập trung vào **Dòng tiền (Cash Flow)** và **Công nợ (Debt)** cho chuỗi quán ăn. Hệ thống đóng vai trò là "Sổ cái điện tử", giúp Chủ quán/Kế toán kiểm soát chặt chẽ tiền vào/ra và tính toán Lãi/Lỗ (P&L) chính xác mà không cần các tính năng vận hành phức tạp (như order món chi tiết hay quản lý nhân sự).

### Nguyên tắc cốt lõi:
1.  **Multi-tenancy:** Hỗ trợ quản lý nhiều chi nhánh (Branches).
2.  **Money-Centric:** Tập trung vào số tiền thực tế, không tập trung vào inventory chi tiết.
3.  **Audit-Ready:** Mọi giao dịch đều có lịch sử, người tạo, thời gian và bằng chứng.

---

## II. YÊU CẦU NGƯỜI DÙNG (USER REQUIREMENTS)

### 1. Quản lý Đa chi nhánh & Phân quyền (System Admin)
* **Cấu trúc dữ liệu:** Phân tách dữ liệu doanh thu/chi phí theo từng `BranchID`.
* **Roles (Vai trò):**
    * `ADMIN/OWNER`: Xem tất cả, xóa/sửa dữ liệu (có log), xem báo cáo tổng hợp.
    * `ACCOUNTANT`: Xem tất cả, duyệt chi, đối soát công nợ, xuất báo cáo.
    * `STAFF`: Chỉ truy cập dữ liệu của chi nhánh mình, quyền hạn chế (chỉ nhập, không sửa/xóa sau khi lưu).

### 2. Quản lý Doanh thu (Money In)
* **Tạo đơn hàng/Ghi nhận doanh thu (Mobile/Tablet):**
    * Nhập tổng tiền hóa đơn (hoặc chi tiết món cơ bản).
    * Chọn phương thức thanh toán: Tiền mặt, Chuyển khoản, **Ghi nợ**.
* **Quy trình Chốt ca (Shift Closing):**
    * Nhân viên đếm tiền mặt thực tế trong két.
    * Hệ thống tính: `Tiền đầu ca + Thu tiền mặt - Chi tiền mặt = Tiền lý thuyết`.
    * Ghi nhận chênh lệch (Thừa/Thiếu) và bắt buộc nhập lý do giải trình.

### 3. Quản lý Chi phí (Money Out)
* **Phiếu chi tại quán (Petty Cash):**
    * Nhân viên tạo phiếu cho các chi phí nhỏ (mua đá, gas...).
    * **Bắt buộc:** Chụp ảnh hóa đơn upload lên hệ thống.
* **Phiếu chi trung tâm:**
    * Kế toán nhập các chi phí lớn (Thuê nhà, Marketing, Lương).
* **Phân loại chi phí:**
    * Cost of Goods Sold (COGS - Nguyên liệu).
    * Operating Expenses (OPEX - Điện, nước, nhân viên).

### 4. Quản lý Công nợ (Debt Management) - *Critical*
* **Quản lý Đối tác (Partners):**
    * Lưu thông tin Khách hàng (để bán nợ) và Nhà cung cấp (để mua nợ).
    * Thiết lập hạn mức nợ (Credit Limit).
* **Giao dịch Công nợ:**
    * **Bán nợ:** Đơn hàng trạng thái `Unpaid` -> Tăng `Receivable` (Phải thu).
    * **Mua nợ:** Phiếu nhập hàng trạng thái `Unpaid` -> Tăng `Payable` (Phải trả).
    * **Thu nợ (Debt Collection):** Khách trả tiền nợ -> Tiền mặt/Bank tăng -> `Receivable` giảm.
    * **Trả nợ (Debt Repayment):** Trả tiền NCC -> Tiền mặt/Bank giảm -> `Payable` giảm.
* **Cấn trừ công nợ:** Cho phép bù trừ nếu đối tác vừa là khách vừa là NCC.

### 5. Báo cáo & Dashboard (Reporting)
* **Dashboard Chủ quán:** Biểu đồ doanh thu, Chi phí, Lợi nhuận ước tính theo ngày/tháng.
* **Báo cáo P&L (Lãi Lỗ):** `Doanh thu - (Giá vốn + Chi phí)`.
* **Sổ quỹ tiền mặt:** Theo dõi dòng tiền thực tế ra/vào tại từng két.
* **Báo cáo Tuổi nợ:** Danh sách ai đang nợ, nợ bao lâu.

---

## III. THIẾT KẾ KỸ THUẬT (TECHNICAL IMPLEMENTATION)

### 1. Database Schema (Relational - PostgreSQL/MySQL)

Dưới đây là lược đồ cơ sở dữ liệu cốt lõi (Core Tables):

```sql
-- 1. Bảng Chi nhánh
CREATE TABLE branches (
    id BIGINT PRIMARY KEY,
    name VARCHAR(255),
    address VARCHAR(255)
);

-- 2. Bảng Đối tác (Khách hàng & NCC gộp chung để xử lý cấn trừ)
CREATE TABLE partners (
    id BIGINT PRIMARY KEY,
    name VARCHAR(255),
    type ENUM('CUSTOMER', 'SUPPLIER', 'BOTH'),
    phone VARCHAR(20),
    current_debt DECIMAL(19, 4) DEFAULT 0 -- Dương là họ nợ mình, Âm là mình nợ họ
);

-- 3. Bảng Giao dịch tài chính (Trung tâm của hệ thống)
CREATE TABLE transactions (
    id BIGINT PRIMARY KEY,
    branch_id BIGINT,
    user_id BIGINT,
    partner_id BIGINT NULL, -- Null nếu khách vãng lai
    
    transaction_type ENUM('SALE', 'EXPENSE', 'DEBT_COLLECTION', 'DEBT_REPAYMENT'),
    payment_method ENUM('CASH', 'BANK', 'DEBT'),
    
    total_amount DECIMAL(19, 4), -- Tổng giá trị giao dịch
    paid_amount DECIMAL(19, 4),  -- Số tiền thực tế thanh toán ngay lúc đó
    
    transaction_date TIMESTAMP,
    notes TEXT,
    evidence_image_url VARCHAR(500), -- Link ảnh hóa đơn
    
    is_verified BOOLEAN DEFAULT FALSE -- Kế toán duyệt
);

-- 4. Bảng Lịch sử Công nợ (Để truy vết Audit)
CREATE TABLE debt_logs (
    id BIGINT PRIMARY KEY,
    partner_id BIGINT,
    transaction_id BIGINT, -- Link tới giao dịch gốc
    amount_change DECIMAL(19, 4), -- Số tiền tăng/giảm nợ
    balance_after DECIMAL(19, 4), -- Dư nợ sau giao dịch
    created_at TIMESTAMP
);

-- 5. Bảng Chốt ca
CREATE TABLE shift_closings (
    id BIGINT PRIMARY KEY,
    branch_id BIGINT,
    staff_id BIGINT,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    
    system_cash DECIMAL(19, 4), -- Tiền máy tính
    actual_cash DECIMAL(19, 4), -- Tiền đếm được
    difference DECIMAL(19, 4),  -- Chênh lệch
    explanation TEXT
);


2. Backend Implementation Strategy (Java/Spring Boot)
API Design: RESTful API.

Data Type: Bắt buộc sử dụng BigDecimal cho mọi tính toán tiền tệ.

Service Layer Logic:

TransactionService: Khi tạo một transaction mới, cần kích hoạt @Transactional để cập nhật đồng thời 3 nơi:

Lưu bản ghi vào bảng transactions.

Cập nhật current_debt trong bảng partners (nếu có nợ).

Ghi log vào debt_logs.

Security: Spring Security + JWT. Phân quyền dựa trên role và branch_id (Ví dụ: Filter query luôn có WHERE branch_id = user.branch_id nếu user không phải Admin).

3. Frontend Implementation Strategy (React)
State Management: Redux Toolkit hoặc React Query (TanStack Query) để quản lý cache dữ liệu server.

UI Framework:

Desktop (Admin/Accountant): Ant Design hoặc Material UI (dạng Dashboard, Table nhiều dữ liệu).

Mobile (Staff/Owner): Tối ưu hóa UI cho touch (Button to, Input nhập tiền có format tự động 1,000,000).

Offline Handling: Sử dụng Service Worker cơ bản để cache static assets. Khi mất mạng, form nhập liệu nên lưu vào localStorage, khi có mạng tự động sync lên server.

Input Mask: Sử dụng thư viện như react-number-format để định dạng tiền tệ ngay lúc nhập.

4. Logic Xử lý Công nợ Phức tạp (Edge Cases)
Thanh toán một phần (Partial Payment):

Khách mua đơn 1tr, trả trước 500k, nợ 500k.

-> transactions: total=1tr, paid=500k, method=DEBT.

-> partners: Tăng nợ 500k.

Thu nợ (Debt Collection):

Khách đến trả 500k nợ cũ.

-> transactions: type=DEBT_COLLECTION, total=500k, paid=500k.

-> partners: Giảm nợ 500k.

Lưu ý: Giao dịch này làm tăng tiền mặt trong két (Cash Flow) nhưng KHÔNG làm tăng Doanh thu (Sales Revenue) trên báo cáo P&L.