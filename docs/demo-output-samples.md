# Demo Output Samples — RMS QA Demo Session
**Dùng cùng với:** `demo-guide.md` và `demo-prompts.md`

> Đây là các output **mẫu** — kết quả thực tế khi demo sẽ có thể
> khác về cách diễn đạt nhưng nội dung cốt lõi sẽ tương tự.
> Dùng file này để:
> (1) Chuẩn bị trước — biết output sẽ trông như thế nào
> (2) Biết điểm nào cần highlight với team tại mỗi bước
> (3) Chuẩn bị câu hỏi phản biện nếu AI output khác với mẫu này

---

## OUTPUT BƯỚC 1 — Phân tích điểm mờ trong yêu cầu

### 🎯 Điểm cần highlight với team:
Trước khi show output, ghi nhớ những gì team vừa nói. Sau đó so sánh.
Câu hỏi: *"AI bắt được những điểm team vừa nêu không? Thêm được gì?"*

---

### Output mẫu Claude sẽ trả về:

**1. Điểm còn mờ / có thể hiểu nhiều cách:**

**[A] Hạn mức tín dụng hoạt động như thế nào?**
Khách hàng đề cập "đặt hạn mức tín dụng cho từng khách" nhưng không
rõ: hệ thống *chặn* giao dịch khi vượt hạn mức, hay chỉ *cảnh báo*?
Nếu chặn, nhân viên có quyền override không?

**[B] "Số tiền lý thuyết trong két" khi chốt ca lấy từ đâu?**
Yêu cầu nói "dựa trên doanh thu và các khoản chi đã nhập trong ca"
nhưng không đề cập *opening cash* — tức là tiền đầu ca lấy từ đâu?
Từ closing của ca trước? Nhân viên nhập tay? Đây là input quan trọng
cho công thức tính.

**[C] "Trả một phần" có giới hạn dưới không?**
Khách hàng đưa ví dụ "trả 500k, nợ 500k" nhưng không rõ:
paid_amount = 0 có hợp lệ không (nợ toàn bộ)? Hay bắt buộc phải
trả ít nhất một phần?

**[D] Ai được phép thực hiện debt offset?**
Yêu cầu mô tả tính năng "trừ qua lại" nhưng không nêu role nào có
quyền. Nhân viên có thể tự offset không, hay chỉ kế toán?

**[E] "Không được sửa sau khi lưu" áp dụng cho ai?**
Yêu cầu nói giao dịch không được sửa, nhưng sau đó cũng nói "admin
sửa hoặc xóa bất cứ thứ gì phải có log". Điều này tạo ra mâu thuẫn:
admin có được sửa không? Và nếu được, quy trình là gì?

---

**2. Trường hợp biên chưa được đề cập:**

- Nhân viên nhập paidAmount > totalAmount (ví dụ: hóa đơn 1 triệu,
  trả 2 triệu). Hệ thống xử lý thế nào?
- Chuyển giao ca mà ca trước chưa chốt — ca mới có bắt đầu được không?
- Khách cùng lúc vừa là người nợ vừa có credit limit — offset có tính
  vào credit limit không?
- Giao dịch bị lỗi giữa chừng (network timeout) — hệ thống có rollback
  tự động không?
- Nhân viên nhập chi phí không có internet — khi sync lại, thứ tự
  giao dịch và tổng tiền ca có chính xác không?

---

**3. Mâu thuẫn tiềm ẩn:**

**[X] "Không sửa" vs. "Admin có log":**
Phần "Mọi giao dịch không được sửa" và phần "Admin sửa phải có log"
tạo ra ambiguity: liệu admin có quyền exception, hay admin cũng không
được sửa mà chỉ được tạo bút toán đảo ngược?

**[Y] Khoản thu nợ vs. Doanh thu:**
Khách hàng tự nhắc "tiền thu nợ không phải doanh thu" ở phần báo
cáo — nhưng ở Phần 1 (doanh thu hàng ngày), khi khách trả nợ cũng
được mô tả trong cùng flow. Nếu nhân viên nhập thu nợ nhầm thành
doanh thu, hệ thống có phát hiện không?

---

> **📌 Điểm presenter nên highlight:**
> Điểm [B] về opening cash thường bị dev giả định và gây bug thực tế.
> Điểm [E] về admin override vs. immutability là câu hỏi kiến trúc quan trọng.
> Đây là những thứ chỉ QA/BA mới nghĩ ra — không phải AI tự sáng tạo.

---

---

## OUTPUT BƯỚC 2 — User Story + Acceptance Criteria

### 🎯 Điểm cần highlight với team:
Sau khi Claude trả về, mở `requirements-document.md` tìm US-005 để so sánh.
Câu hỏi: *"AC nào AI có mà BA bỏ sót? AC nào BA có mà AI thiếu?"*

---

### Output mẫu Claude sẽ trả về:

**User Story:**
> As a **Staff member at a branch**,
> I want to **record a sale where the customer pays partially or fully on credit**,
> So that **the outstanding amount is automatically tracked against their account
> without me having to record it separately.**

---

**Acceptance Criteria:**

**AC-01 — Happy path: Full credit sale (paid = 0)**
- Given: A valid partner exists in the system with no credit limit set
- When: Staff creates a SALE transaction with totalAmount = 1,000,000 and paidAmount = 0
- Then: Transaction is saved with paymentMethod = DEBT
- And: Partner's current_debt increases by 1,000,000
- And: A debt_log entry is created showing amountChange = +1,000,000 and correct balanceAfter

**AC-02 — Happy path: Partial payment**
- Given: A valid partner exists with current_debt = 500,000
- When: Staff creates a SALE with totalAmount = 1,000,000 and paidAmount = 300,000
- Then: Transaction is saved successfully
- And: Partner's current_debt increases by 700,000 (= total - paid)
- And: A debt_log entry records amountChange = +700,000

**AC-03 — Credit limit enforced**
- Given: A partner has credit_limit = 2,000,000 and current_debt = 1,800,000
- When: Staff attempts a SALE with totalAmount = 500,000 and paidAmount = 0
- Then: The system blocks the transaction (or warns) because new debt (300,000) would exceed remaining limit (200,000)
- And: An appropriate error message is shown to staff

**AC-04 — Partner not found**
- Given: Staff enters a partner ID that does not exist
- When: Staff submits the transaction
- Then: The system returns an error "Partner not found"
- And: No transaction is saved and no debt_log is created

**AC-05 — Atomicity**
- Given: A valid partner and branch
- When: The transaction is being saved and a system error occurs mid-process
- Then: Neither the transaction nor the debt_log is persisted (full rollback)
- And: The partner's current_debt remains unchanged

**AC-06 — paidAmount equals totalAmount (cash sale via debt form)**
- Given: Staff selects DEBT payment but enters paidAmount = totalAmount
- When: Transaction is submitted
- Then: Transaction saves successfully
- And: debtDelta = 0, so no debt_log entry is created and partner's balance is unchanged

---

### So sánh với US-005 trong requirements-document.md:

| Điểm | AI generate | BA đã viết (US-005) |
|---|---|---|
| Credit limit enforcement | ✅ Có (AC-03) | ❌ Không có |
| Atomicity | ✅ Có (AC-05) | ✅ Có (AC-005-5) |
| paidAmount = totalAmount edge case | ✅ Có (AC-06) | ❌ Không có |
| debt_log balance before AND after | ❌ Chỉ đề cập balanceAfter | ✅ Có "balance before and after" (AC-005-4) |
| Partner search required when DEBT | ❌ Không nêu UI flow | ✅ Có (AC-005-1) |

> **📌 Điểm presenter nên highlight:**
> AI tìm được credit limit case mà BA bỏ sót.
> Nhưng AI không biết UI flow (khi chọn DEBT, partner field hiện ra) vì
> đó là quyết định design — không có trong raw requirement.
> "Domain knowledge của bạn là thứ AI không có" — đây là minh họa rõ nhất.

---

---

## OUTPUT BƯỚC 3 — Test Cases Black-box

### 🎯 Điểm cần highlight với team:
Sau khi Claude trả về bảng test case, hỏi: *"Có case nào quan trọng
mà AI bỏ sót không?"* — để team tìm và tự gõ follow-up vào Claude.

---

### Output mẫu Claude sẽ trả về (trích):

| TC ID | Tên Test Case | Điều kiện tiên quyết | Input | Expected Result | Loại |
|---|---|---|---|---|---|
| TC-001 | Ghi nợ toàn bộ — partner hợp lệ | Partner tồn tại, không có credit limit | total=1,000,000 / paid=0 / partner=ID_001 | Transaction saved, debt+1,000,000, debt_log created | Happy |
| TC-002 | Ghi nợ một phần — partial payment | Partner tồn tại, current_debt=0 | total=1,000,000 / paid=400,000 | Transaction saved, debt+600,000, debt_log recorded | Happy |
| TC-003 | paidAmount = totalAmount | Partner tồn tại | total=500,000 / paid=500,000 | Transaction saved, debtDelta=0, NO debt_log created | Edge |
| TC-004 | paidAmount > totalAmount | Partner tồn tại | total=500,000 / paid=800,000 | ❓ Hệ thống nên reject — nhưng hiện tại behavior chưa rõ | Edge |
| TC-005 | Partner không tồn tại | — | partnerId=99999 (invalid) | Error: "Partner not found", no transaction saved | Negative |
| TC-006 | Vượt credit limit | Partner credit_limit=1,000,000 / current_debt=900,000 | total=200,000 / paid=0 | Transaction blocked / warning shown | Negative |
| TC-007 | Không nhập partner khi payment=DEBT | — | payment=DEBT / partnerId=null | Error: partner is required for DEBT transactions | Negative |
| TC-008 | Transaction rollback khi lỗi giữa chừng | — | Simulate DB error after transaction save | No debt_log created, partner.currentDebt unchanged | Edge |
| TC-009 | Debt log ghi đúng balance before/after | Partner current_debt=500,000 | total=1,000,000 / paid=0 | debt_log.balanceAfter = 1,500,000 | Happy |
| TC-010 | Staff chỉ thấy partner trong branch mình | STAFF role, branch=A | Xem danh sách partner | Chỉ thấy partner liên quan đến branch A | Security |

---

> **📌 Case AI thường BỎ SÓT (gợi ý hỏi team):**
> - Giao dịch CASH bình thường có partner_id → debt logic có chạy không?
>   *(Đây chính là Bug #2 mà chúng ta sẽ tìm ở bước 4-5)*
> - Hai staff cùng lúc tạo giao dịch cho cùng một partner — race condition?
> - Partner type = SUPPLIER tạo SALE transaction — có bị chặn không?
>
> Nếu team tìm được case nào — để họ tự gõ vào Claude. Đây là moment
> minh họa tư duy #3 rõ nhất của cả buổi.

---

---

## OUTPUT BƯỚC 4 — Map logic branches

### 🎯 Điểm cần highlight với team:
So sánh với những gì team đoán lúc trước. Highlight phần "dễ bị bỏ sót".

---

### Output mẫu Claude sẽ trả về:

**Branches trong createTransaction():**

| # | Điều kiện | Nhánh TRUE | Nhánh FALSE |
|---|---|---|---|
| B1 | `request.getBranchId() != null` | Set branch | Throw RuntimeException |
| B2 | `request.getPartnerId() != null` | Set partner | Skip (no partner) |
| B3 | `transaction.getPartner() != null` | Call handleDebtLogic() | Skip debt logic entirely |

**Branches trong handleDebtLogic():**

| # | Điều kiện | Hành động |
|---|---|---|
| B4 | type == SALE | debtDelta = total - paid |
| B5 | type == EXPENSE | debtDelta = paid - total |
| B6 | type == DEBT_COLLECTION | debtDelta = -paid |
| B7 | type == DEBT_REPAYMENT | debtDelta = +paid |
| B8 | (none of above) | debtDelta = 0 (no change) |
| B9 | `debtDelta != 0` | Update partner.currentDebt + save DebtLog |
| B10 | `debtDelta == 0` | No DB update at all |

---

**⚠️ Nhánh dễ bỏ sót — QA black-box thường không thấy:**

**[BỎ SÓT #1] — B3: Trigger điều kiện sai**
`handleDebtLogic()` được gọi khi `partner != null` — **không phải** khi
`paymentMethod == DEBT`. Điều này có nghĩa:
- Một giao dịch CASH bình thường, nếu có partner_id, vẫn sẽ chạy
  handleDebtLogic() và tạo debt log.
- QA black-box chỉ test "giao dịch DEBT có tạo debt log không" — không
  nghĩ đến "giao dịch CASH với partner có tạo nhầm debt log không".

**[BỎ SÓT #2] — B8: Transaction type không khớp**
Nếu một transaction có type ngoài 4 loại trên (ví dụ: type = null hoặc
type lạ), debtDelta = 0 và không có gì xảy ra — không có error, không
có log. Hành vi âm thầm này rất khó phát hiện.

**[BỎ SÓT #3] — B4: paidAmount > totalAmount**
Khi type = SALE và paid > total, debtDelta = total - paid → âm.
Điều này có nghĩa partner.currentDebt sẽ giảm (quán đang nợ lại khách).
Không có validation nào ngăn điều này.

---

> **📌 Điểm presenter nên highlight:**
> "Chú ý B3 — đây không phải lỗi ngẫu nhiên. Dev đang dùng `partner != null`
> thay vì `paymentMethod == DEBT` để trigger debt logic. Về mặt flow thông thường
> có vẻ đúng — nhưng về edge case thì sai. Test case black-box của chúng ta
> có ai test giao dịch CASH với partner không?"

---

---

## OUTPUT BƯỚC 5 — Tìm bug và logic sai

### 🎯 Điểm cần highlight với team:
Từng bug dừng lại hỏi team đánh giá mức độ nghiêm trọng TRƯỚC KHI
show mức độ AI đề xuất. So sánh đánh giá của team vs. AI.

---

### Output mẫu Claude sẽ trả về:

---

**🐛 BUG #1 — deleteTransaction() không reverse debt**
**Mức độ:** HIGH

**Mô tả:**
Method `deleteTransaction()` xóa record transaction trực tiếp mà không
reverse các thay đổi đã tác động lên `partner.currentDebt` và `debt_logs`.
Dev tự comment: *"Warning: This implies reversing debt logic which is complex.
For simple MVP, just delete."*

**Tác động:**
Nếu một giao dịch ghi nợ (SALE với paid=0) bị xóa:
- Transaction biến mất khỏi hệ thống
- Nhưng partner.currentDebt vẫn tăng như cũ
- debt_log vẫn tồn tại và không có entry đảo ngược
- Kết quả: Báo cáo công nợ sai, khách bị ghi nợ oan sau khi giao dịch
  đã bị xóa

**Test case để reproduce:**
1. Tạo SALE transaction: partner=A, total=1,000,000, paid=0
   → Verify: partner.currentDebt = 1,000,000, debt_log created
2. Delete transaction đó qua API/Admin
3. Verify: partner.currentDebt vẫn = 1,000,000 ✗ (expected: 0)
4. Verify: debt_log entry vẫn còn với amountChange = +1,000,000 ✗

**Ghi chú:**
Lý do xử lý đúng cần tạo "Void transaction" — một bút toán đảo ngược
thay vì xóa trực tiếp. Đây là thiết kế chuẩn của hệ thống tài chính.

---

**🐛 BUG #2 — handleDebtLogic() trigger sai điều kiện**
**Mức độ:** HIGH

**Mô tả:**
Điều kiện trigger handleDebtLogic() là `if (transaction.getPartner() != null)`
thay vì kiểm tra payment method. Điều này khiến debt logic chạy cho
**mọi giao dịch có partner** — dù là CASH hay BANK transfer.

**Tác động:**
Nhân viên tạo giao dịch CASH bình thường cho một khách hàng có trong
hệ thống (có partner_id). Hệ thống tự động tạo debt log với debtDelta = 0
(vì paid = total). Đây là trường hợp B10 — không gây ra sai số ngay,
nhưng về mặt logic nghiệp vụ là không đúng: một giao dịch CASH không
nên trigger bất kỳ debt operation nào.

**Trường hợp nguy hiểm hơn:**
Nếu nhân viên tạo giao dịch CASH nhưng nhập paid < total (do nhầm lẫn),
hệ thống sẽ tạo debt log không mong muốn — mặc dù đây không phải
giao dịch ghi nợ.

**Test case để reproduce:**
1. Tạo SALE transaction: type=SALE, paymentMethod=CASH, total=500,000,
   paid=500,000, partnerId=ID_001
2. Verify: Không có debt_log mới được tạo ✗ (bug: debt logic vẫn được
   gọi, debtDelta=0 nên không có DB write — nhưng nếu paid != total thì
   sẽ có write sai)

---

**🐛 BUG #3 — Thiếu validation: paidAmount > totalAmount**
**Mức độ:** MEDIUM

**Mô tả:**
Không có validation nào kiểm tra `paidAmount <= totalAmount`. Khi
type=SALE và paidAmount > totalAmount:
`debtDelta = total.subtract(paid)` → kết quả âm
→ `partner.currentDebt` giảm xuống (âm hơn hoặc trở về 0)

**Tác động:**
Về nghiệp vụ: Quán đang "nợ" lại khách trong khi thực tế đây là giao
dịch bán hàng. Dữ liệu công nợ sai hoàn toàn.
Về kỹ thuật: Code chạy không báo lỗi, BigDecimal xử lý số âm không
ném exception.

**Test case để reproduce:**
1. Tạo SALE: total=500,000, paid=800,000, partnerId=ID_001 (initial debt=0)
2. Verify: partner.currentDebt = -300,000 ✗ (expected: reject with validation error)
3. Verify: debt_log shows amountChange = -300,000 ✗

---

**❓ MISSING FEATURE — ShiftClosing không có service/controller**
**Mức độ:** HIGH (blocking)

**Mô tả:**
Entity `ShiftClosing` tồn tại trong codebase với đầy đủ fields, nhưng
không có `ShiftClosingService`, `ShiftClosingServiceImpl`, hay
`ShiftClosingController`. Feature chốt ca hoàn toàn không thể test qua API.

*(Chi tiết sẽ được phân tích kỹ hơn ở Bước 6)*

---

> **📌 Điểm presenter nên highlight tại Bug #2:**
> "AI mô tả điều này chính xác. Nhưng AI có biết đây là *sai* không —
> hay chỉ mô tả code đang làm gì? Chính bạn mới là người biết business
> rule đúng phải là gì: chỉ giao dịch DEBT mới trigger debt log."
>
> Đây là minh họa tư duy #2 rõ nhất — AI là công cụ đọc và mô tả,
> bạn là người đánh giá đúng/sai dựa trên nghiệp vụ.

---

---

## OUTPUT BƯỚC 6 — Missing feature từ ShiftClosing

### 🎯 Điểm cần highlight với team:
Đây là tình huống thực tế nhất: dev bàn giao "xong" nhưng QA không
test được gì. Câu hỏi: *"Không có AI, bạn mất bao lâu để biết điều này?"*

---

### Output mẫu Claude sẽ trả về:

**1. Những gì còn thiếu để feature hoạt động:**

| Thành phần | Trạng thái |
|---|---|
| Entity `ShiftClosing` | ✅ Có — đầy đủ fields |
| Repository `ShiftClosingRepository` | ⚠️ Cần kiểm tra (thường được generate tự động) |
| Service interface `ShiftClosingService` | ❌ Không tìm thấy |
| Service impl `ShiftClosingServiceImpl` | ❌ Không tìm thấy |
| Controller `ShiftClosingController` | ❌ Không tìm thấy |
| Business logic: tính systemCash | ❌ Chưa implement |
| Business logic: enforce explanation khi có chênh lệch | ❌ Chưa implement |
| Business logic: lock record sau khi submit | ❌ Chưa implement |

**Tóm lại:** Entity đã được thiết kế đúng, nhưng toàn bộ business logic
và API layer chưa được viết. Feature này **không thể test** qua bất kỳ
endpoint nào hiện tại.

---

**2. QA có thể test được gì và không được gì:**

**Test được (ở tầng DB/unit nếu có):**
- Schema đúng chưa: các cột có đủ không, kiểu dữ liệu có phù hợp không
- Quan hệ FK với Branch và User có đúng không

**Không test được (do thiếu service/controller):**
- Luồng chốt ca qua API
- Công thức tính systemCash (Opening + Cash In - Cash Out)
- Bắt buộc nhập explanation khi có chênh lệch
- Immutability (record không sửa được sau submit)
- Phân quyền: chỉ STAFF chi nhánh mới chốt ca của chi nhánh đó

---

**3. Test cases chuẩn bị sẵn để test khi dev implement xong:**

| TC ID | Tên | Điều kiện | Expected |
|---|---|---|---|
| SC-001 | Chốt ca — số khớp | Opening=200k, Cash in=1M, Cash out=300k, Actual=900k | Diff=0, submit OK không cần explanation |
| SC-002 | Chốt ca — thiếu hụt | Opening=200k, Cash in=1M, Cash out=300k, Actual=800k | Diff=-100k, explanation bắt buộc |
| SC-003 | Chốt ca — thừa | Actual > systemCash | Diff dương, explanation bắt buộc |
| SC-004 | Submit không có explanation khi diff ≠ 0 | Có chênh lệch, explanation trống | Reject, error message |
| SC-005 | Sửa record đã submit | Shift closing đã được lưu | HTTP 405/400, record không thay đổi |
| SC-006 | Staff chốt ca branch khác | STAFF branch A cố chốt ca branch B | HTTP 403 Forbidden |
| SC-007 | Opening cash lấy từ đâu khi là ca đầu tiên | Ca đầu tiên của ngày | Cần làm rõ business rule với BA |

---

> **📌 Điểm presenter nên highlight:**
> "AI xác định được feature này chưa implement chỉ từ việc đọc entity
> và structure. Không cần chạy app, không cần gọi API.
>
> Trong thực tế, nếu không có AI review, QA sẽ ngồi setup môi trường,
> cố gắng gọi API shift closing, nhận 404, rồi mất thời gian tìm hiểu
> xem endpoint nằm ở đâu — trước khi nhận ra feature chưa có.
>
> Với AI: 2 phút đọc code → biết ngay. *Đây là giá trị thực tế.*"

---

---

## BẢNG TÓM TẮT — Các điểm quan trọng nhất toàn buổi

| Bước | Điểm cần nhớ | Tư duy |
|---|---|---|
| Bước 1 | AI tìm điểm mờ tốt hơn khi ta đã tư duy trước | #1 |
| Bước 2 | AI generate AC khá tốt — nhưng thiếu UI flow và context nghiệp vụ | #2 |
| Bước 3 | Bộ test case tốt nhất đến từ vòng lặp hỏi-tinh chỉnh | #3 |
| Bước 4 | AI thấy `partner != null` trigger debt — nhưng chỉ bạn biết đó là sai | #2 |
| Bước 5 | Bug deleteTransaction() — dev tự biết sai nhưng vẫn để đó | #2 |
| Bước 6 | Feature missing → phát hiện nhanh chóng, không mất thời gian setup | #1 + #2 |
