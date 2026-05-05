-- ============================================================
-- RMS Database Initialization Script
-- File này chạy tự động khi PostgreSQL container khởi tạo lần đầu.
-- Lưu ý: Chỉ chạy 1 lần khi volume postgres_data còn trống.
-- ============================================================

-- Tạo bảng branches
CREATE TABLE IF NOT EXISTS branches (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255),
    address VARCHAR(255)
);

-- Tạo bảng users
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(50),
    full_name VARCHAR(255)
);

-- Tạo bảng liên kết user - branch
CREATE TABLE IF NOT EXISTS user_branches (
    user_id BIGINT NOT NULL REFERENCES users(id),
    branch_id BIGINT NOT NULL REFERENCES branches(id),
    PRIMARY KEY (user_id, branch_id)
);

-- Tạo bảng partners
CREATE TABLE IF NOT EXISTS partners (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255),
    type VARCHAR(50),
    phone VARCHAR(50),
    current_debt NUMERIC(19, 4) DEFAULT 0
);

-- Tạo bảng transactions
CREATE TABLE IF NOT EXISTS transactions (
    id BIGSERIAL PRIMARY KEY,
    transaction_type VARCHAR(50),
    payment_method VARCHAR(50),
    total_amount NUMERIC(19, 4),
    paid_amount NUMERIC(19, 4),
    transaction_date TIMESTAMP,
    notes TEXT,
    evidence_image_url VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    branch_id BIGINT REFERENCES branches(id),
    partner_id BIGINT REFERENCES partners(id),
    user_id BIGINT REFERENCES users(id)
);

-- Tạo bảng debt_logs
CREATE TABLE IF NOT EXISTS debt_logs (
    id BIGSERIAL PRIMARY KEY,
    amount_change NUMERIC(19, 4),
    balance_after NUMERIC(19, 4),
    created_at TIMESTAMP,
    partner_id BIGINT REFERENCES partners(id),
    transaction_id BIGINT REFERENCES transactions(id)
);

-- Tạo bảng shift_closings
CREATE TABLE IF NOT EXISTS shift_closings (
    id BIGSERIAL PRIMARY KEY,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    system_cash NUMERIC(19, 4),
    actual_cash NUMERIC(19, 4),
    difference NUMERIC(19, 4),
    explanation TEXT,
    branch_id BIGINT REFERENCES branches(id),
    staff_id BIGINT REFERENCES users(id)
);
