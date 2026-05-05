-- ============================================================
-- RMS Seed Data - Dữ liệu mẫu cho môi trường Test
-- File này chạy tự động sau 01-create-tables.sql
-- ============================================================

-- --------------------------------------------------------
-- Tạo tài khoản Admin
-- Username: admin | Password: admin123
-- --------------------------------------------------------
INSERT INTO users (username, password, role, full_name)
VALUES (
    'admin',
    '$2a$10$IL14gMLxnP4W0EN/hHQHvu4G55jR8Ib6QyJxgLsRtP6dtMgMS5S52',
    'ADMIN_OWNER',
    'Quản trị viên'
)
ON CONFLICT (username) DO NOTHING;

-- --------------------------------------------------------
-- Tạo tài khoản Kế toán (để test phân quyền)
-- Username: ketoan | Password: ketoan123
-- --------------------------------------------------------
INSERT INTO users (username, password, role, full_name)
VALUES (
    'ketoan',
    '$2a$10$Aaoc7jyDGbBbag17qMtGKeG4MiZphgNYLKUT29/1gYemvyPHEYmvW',
    'ACCOUNTANT',
    'Nguyễn Văn Kế Toán'
)
ON CONFLICT (username) DO NOTHING;

-- --------------------------------------------------------
-- Tạo tài khoản Nhân viên (để test phân quyền)
-- Username: nhanvien | Password: nhanvien123
-- --------------------------------------------------------
INSERT INTO users (username, password, role, full_name)
VALUES (
    'nhanvien',
    '$2a$10$f9L6r7efrEr3watc.gyvRuB9XBMNYKwXklpcmkAg7XHuswVjwH4xi',
    'STAFF',
    'Trần Thị Nhân Viên'
)
ON CONFLICT (username) DO NOTHING;

-- --------------------------------------------------------
-- Tạo chi nhánh mẫu
-- --------------------------------------------------------
INSERT INTO branches (id, name, address)
VALUES
    (1, 'Chi nhánh Quận 1', '123 Nguyễn Huệ, Quận 1, TP.HCM'),
    (2, 'Chi nhánh Quận 7', '456 Nguyễn Thị Thập, Quận 7, TP.HCM'),
    (3, 'Chi nhánh Thủ Đức', '789 Võ Văn Ngân, TP. Thủ Đức, TP.HCM')
ON CONFLICT (id) DO NOTHING;

-- Reset sequence sau khi insert với ID cố định
SELECT setval('branches_id_seq', (SELECT MAX(id) FROM branches));

-- --------------------------------------------------------
-- Gán admin vào tất cả chi nhánh
-- --------------------------------------------------------
INSERT INTO user_branches (user_id, branch_id)
SELECT u.id, b.id
FROM users u, branches b
WHERE u.username = 'admin'
ON CONFLICT DO NOTHING;

-- Gán kế toán vào chi nhánh 1 và 2
INSERT INTO user_branches (user_id, branch_id)
SELECT u.id, b.id
FROM users u, branches b
WHERE u.username = 'ketoan' AND b.id IN (1, 2)
ON CONFLICT DO NOTHING;

-- Gán nhân viên vào chi nhánh 1
INSERT INTO user_branches (user_id, branch_id)
SELECT u.id, b.id
FROM users u, branches b
WHERE u.username = 'nhanvien' AND b.id = 1
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- Tạo đối tác mẫu
-- --------------------------------------------------------
INSERT INTO partners (id, name, type, phone, current_debt)
VALUES
    (1, 'Công ty TNHH ABC', 'CUSTOMER', '0901234567', 0),
    (2, 'NCC Thực phẩm XYZ', 'SUPPLIER', '0912345678', 0),
    (3, 'Đại lý Minh Phát', 'CUSTOMER', '0923456789', 0)
ON CONFLICT (id) DO NOTHING;

SELECT setval('partners_id_seq', (SELECT MAX(id) FROM partners));
