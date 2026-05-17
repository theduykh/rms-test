# Demo Guide — AI-Assisted QA Practice
**Project:** RMS (Revenue & Debt Management System)
**Tool:** Claude Chat (claude.ai)
**Thời lượng:** 60 phút
**Người trình bày:** [Tên bạn]

---

## SỢI CHỈ ĐỎ XUYÊN SUỐT BUỔI DEMO

Kỹ năng thực sự bạn muốn truyền tải không phải là cách dùng Claude.
Mà là **tư duy làm việc cùng AI** — thứ quyết định người dùng AI
giỏi hay dở, dù dùng tool nào.

Ba dịch chuyển tư duy cần lồng vào tự nhiên tại từng bước:

| Ký hiệu | Dịch chuyển tư duy | Câu hỏi gợi mở |
|---|---|---|
| 🧠#1 | "AI làm thay" → "AI khuếch đại tư duy mình" | *"Trước khi hỏi AI — mình đã biết gì? Mình cần AI giúp ở bước nào cụ thể?"* |
| 🧠#2 | "Tin kết quả" → "Mình là người kiểm chứng" | *"Output này đúng trong ngữ cảnh nào? AI đang assume gì mà có thể sai?"* |
| 🧠#3 | "Hỏi một lần" → "Đối thoại để tinh chỉnh" | *"Output này thiếu gì? Mình cần hỏi tiếp điều gì để kết quả tốt hơn?"* |

**Cách dùng:** Không giải thích lý thuyết. Chỉ đặt câu hỏi đúng lúc.
Team sẽ tự rút ra — đó mới là học thật sự.

---

## CHUẨN BỊ TRƯỚC KHI BẮT ĐẦU

### Mở sẵn các tab sau trên trình duyệt:
1. **claude.ai** — đã đăng nhập, new conversation
2. **File `customer-requirements-raw.md`** — mở bằng VS Code hoặc text editor
3. **File `TransactionServiceImpl.java`** — mở bằng VS Code
4. **File `ShiftClosing.java`** — mở bằng VS Code (dùng cho phần cuối)

### Kiểm tra nhanh:
- Màn hình đủ lớn để team đọc được text trên Claude Chat
- Font size trình duyệt tăng lên ~125% cho dễ nhìn
- Đã copy sẵn nội dung `customer-requirements-raw.md` vào clipboard

### Tâm thế khi demo:
Đây là **buổi khám phá cùng nhau**, không phải bài thuyết trình.
Khi AI trả lời, đừng vội nhận xét — hỏi team trước. Chính phản ứng
của team mới là nội dung buổi demo. Bạn đang modeling tư duy, không
phải trình diễn kỹ năng.

---

## PHẦN MỞ ĐẦU [5 phút]

### Nói với team:
> "Hôm nay chúng ta sẽ thực hành trực tiếp trên một project thật —
> hệ thống quản lý thu chi cho chuỗi F&B. Tôi sẽ đóng vai QA vừa
> nhận được yêu cầu từ khách hàng. Chúng ta sẽ dùng AI để đi từ tờ
> yêu cầu đó ra bộ test case hoàn chỉnh — và sau đó đọc thẳng vào
> source code để tìm những thứ mà test case kia bỏ sót."
>
> "Nhưng thứ tôi thật sự muốn mọi người chú ý hôm nay không phải
> là prompt hay output của AI. Mà là: *tại sao chúng ta hỏi câu đó,
> và chúng ta đánh giá kết quả bằng cái gì.*"

### Show nhanh 2 file cho team xem mặt:
- `customer-requirements-raw.md` — "Đây là yêu cầu do chính chủ
  quán viết, không qua BA chỉnh sửa. Chỉ là người ta mô tả vấn đề
  của mình theo cách họ nghĩ."
- `TransactionServiceImpl.java` — "Đây là source code backend của
  tính năng đã được dev implement và bàn giao. Chúng ta sẽ dùng cái
  này trong phần white-box."

---

## BLOCK 1: BLACK-BOX TESTING [25 phút]

---

### BƯỚC 1 — Phân tích yêu cầu, tìm điểm mờ [5 phút]
> 🧠#1 — *AI khuếch đại tư duy mình*

**Trước khi paste — dừng lại và hỏi team:**
> "Bạn đã đọc sơ qua file requirement này. Theo bạn, chỗ nào trong
> yêu cầu này dễ bị hiểu sai hoặc còn thiếu thông tin?"

*Để team nói 30-60 giây. Ghi nhớ những gì họ nói.*

> "Tốt. Bây giờ mình sẽ hỏi AI câu tương tự — và so sánh xem AI
> thấy được những điểm mình vừa nói không, và thấy thêm được gì."

**Hành động:** Paste toàn bộ `customer-requirements-raw.md` vào
Claude kèm prompt:

```
Dưới đây là mô tả yêu cầu do chính chủ quán viết — không qua BA
hay kỹ thuật viên chỉnh sửa.

Hãy đóng vai một QA Engineer có kinh nghiệm. Đọc yêu cầu này và:
1. Liệt kê những điểm CÒN MỜ HOẶC CÓ THỂ HIỂU NHIỀU CÁCH mà team
   cần làm rõ trước khi bắt đầu test.
2. Liệt kê những TRƯỜNG HỢP BIÊN mà yêu cầu chưa đề cập đến.
3. Liệt kê những MÂU THUẪN TIỀM ẨN giữa các phần trong yêu cầu
   (nếu có).

Trình bày ngắn gọn, mỗi điểm 1-2 câu.

[NỘI DUNG customer-requirements-raw.md]
```

**Sau khi AI trả lời — so sánh với những gì team vừa nói:**
> "Nhìn lại những điểm bạn vừa nêu — AI có bắt được không?
> AI thấy thêm được điểm nào mình chưa nghĩ đến?
> Có điểm nào AI nêu mà bạn thấy không đúng với nghiệp vụ thực tế?"

**Điểm mindset cần nói rõ:**
> "Chú ý: AI tìm được những điểm này không phải vì nó thông minh
> hơn chúng ta. Mà vì chúng ta đã *định hướng* cho nó đúng việc
> cần làm. Chất lượng câu hỏi quyết định chất lượng kết quả."

**Điểm "aha" nghiệp vụ cần highlight:**
AI thường sẽ phát hiện: hạn mức tín dụng áp dụng lúc nào, debt
offset khi nào được phép, opening cash khi chốt ca lấy từ đâu —
những điểm developer hay tự giả định và gây bug.

---

### BƯỚC 2 — Generate User Story + Acceptance Criteria [8 phút]
> 🧠#2 — *Mình là người kiểm chứng*

**Hành động:** Tiếp tục conversation, paste prompt:

```
Bây giờ hãy tập trung vào tính năng "Bán hàng ghi nợ" (khách mua
hàng nhưng chưa trả tiền hoặc trả một phần).

Từ yêu cầu của khách hàng, hãy viết:
1. Một User Story theo format:
   "As a [role], I want to [action], so that [benefit]"
2. Acceptance Criteria đầy đủ theo format Given - When - Then.
   Bao gồm: happy path, các trường hợp lỗi, và các trường hợp
   biên quan trọng.

Lưu ý: khách hàng đề cập đến việc trả một phần (partial payment)
và hạn mức tín dụng — hãy đảm bảo các trường hợp này được cover.
```

**Trong khi chờ AI trả lời:**
> "Lưu ý: chúng ta đang dùng bản raw của khách hàng — không phải
> file BA đã viết sẵn. Chúng ta sẽ so sánh kết quả sau."

**Sau khi AI trả lời — mở `requirements-document.md`, tìm US-005:**

> "Đây là US và AC mà BA đã viết. Bây giờ so sánh hai bản:
> AC nào AI viết mà BA bỏ sót? AC nào BA có mà AI thiếu?
> Quan trọng hơn: AC nào AI viết mà *bạn* biết là sai với
> nghiệp vụ thực tế của hệ thống này?"

**Điểm mindset cần nói rõ:**
> "AI generate được AC khá tốt — nhưng AI không biết một số quyết
> định nghiệp vụ mà BA và khách hàng đã thống nhất trước đó. Chỉ
> có người nắm nghiệp vụ mới phát hiện được những điểm đó.
> *Domain knowledge của bạn là thứ AI không có.*"

---

### BƯỚC 3 — Generate Test Cases Black-box [7 phút]
> 🧠#3 — *Đối thoại để tinh chỉnh*

**Hành động:** Tiếp tục conversation, paste prompt:

```
Dựa vào User Story và Acceptance Criteria vừa tạo, hãy generate
một bộ Test Cases đầy đủ cho tính năng "Bán hàng ghi nợ".

Format bảng với các cột:
TC ID | Tên Test Case | Điều kiện tiên quyết | Bước thực hiện
| Input | Expected Result | Loại (Happy/Negative/Edge)

Phân nhóm rõ ràng. Đảm bảo cover:
- Partial payment (trả một phần)
- Full debt (không trả đồng nào)
- Trường hợp partner không tồn tại
- Trường hợp vượt credit limit
- Trường hợp partial payment lớn hơn total amount
- Đảm bảo debt log được ghi đúng sau mỗi transaction
```

**Sau khi AI trả lời — hỏi team:**
> "Đọc qua bộ test case này. Có case nào quan trọng mà AI bỏ sót
> không? Nếu có, thử nói cho AI biết và xem nó bổ sung thế nào."

*Nếu team tìm được case còn thiếu — để họ tự gõ follow-up vào Claude.*
*Đây chính là moment minh họa tư duy #3 rõ nhất.*

**Điểm mindset cần nói rõ:**
> "Bộ test case tốt nhất không ra từ lần hỏi đầu tiên. Nó ra từ
> vòng lặp: nhìn output → thấy thiếu gì → hỏi thêm → tinh chỉnh.
> Kỹ năng quan trọng là biết *nhìn vào output và thấy mình cần gì
> tiếp theo* — không phải viết prompt hay ngay từ đầu."

**Chuyển tiếp sang white-box:**
> "Bộ test case này tốt — nhưng nó chỉ cover những gì chúng ta
> *biết* từ requirement. Còn những gì developer viết trong code mà
> requirement không đề cập — chúng ta mù hoàn toàn. Đó là lý do
> cần một góc nhìn khác."

---

## BLOCK 2: WHITE-BOX TESTING [25 phút]

---

### CHUYỂN TIẾP — Giới thiệu white-box approach

**Mở file `TransactionServiceImpl.java` cho team xem, nói:**
> "Đây là service xử lý toàn bộ transaction của hệ thống. Dev vừa
> bàn giao, nói là xong. Chúng ta sẽ dùng AI để đọc code này —
> không phải để học Java, mà để tìm những thứ test case black-box
> vừa làm không thể thấy được."

---

### BƯỚC 4 — Map logic branches, tìm test case còn thiếu [8 phút]
> 🧠#1 — *AI khuếch đại tư duy mình*

**Trước khi paste — hỏi team:**
> "Nhìn qua đoạn code này, bạn thấy method nào có vẻ phức tạp nhất?
> Bạn đoán có những nhánh logic nào trong đó?"

*Để team nhìn 30 giây và nói suy nghĩ ban đầu.*

**Hành động:** New conversation mới trên Claude, paste toàn bộ
`TransactionServiceImpl.java` kèm prompt:

```
Đây là source code của TransactionServiceImpl trong một hệ thống
quản lý thu chi F&B. Service này xử lý việc tạo transaction và
tính toán công nợ.

Hãy phân tích source code và:
1. Liệt kê tất cả các NHÁNH LOGIC (branches/conditions) trong
   method createTransaction() và handleDebtLogic().
2. Với mỗi nhánh, đề xuất một test case để cover nhánh đó.
3. Chỉ ra những nhánh mà một QA black-box tester rất dễ BỎ SÓT
   vì chúng không hiện ra trực tiếp trên UI.

[NỘI DUNG TransactionServiceImpl.java]
```

**Sau khi AI trả lời:**
> "So sánh với những gì bạn đoán lúc nãy — AI tìm thêm được gì?
> Có test case nào trong danh sách này mà bạn KHÔNG thấy trong bộ
> black-box chúng ta vừa tạo?"

**Điểm "aha" cần highlight — handleDebtLogic() trigger sai:**
> "Chú ý điểm này: `handleDebtLogic()` chạy bất cứ khi nào có
> `partner_id` — không quan tâm payment method là CASH hay DEBT.
> Tức là một giao dịch tiền mặt bình thường vẫn có thể tạo ra
> debt log — nếu có partner. Bộ test case black-box của chúng ta
> có case nào kiểm tra điều này không?"

---

### BƯỚC 5 — Tìm bug và logic sai [9 phút]
> 🧠#2 + 🧠#3 — *Kiểm chứng bằng nghiệp vụ + Đối thoại tinh chỉnh*

**Hành động:** Tiếp tục conversation, paste prompt:

```
Bây giờ hãy đóng vai một Senior QA Engineer đang review code này
trước khi release. Tìm kiếm:

1. LỖI LOGIC: Có chỗ nào code xử lý sai so với những business rule
   thông thường của hệ thống thu chi không?
   (Gợi ý: xem kỹ deleteTransaction() và điều kiện trigger
   handleDebtLogic())

2. THIẾU VALIDATION: Có input nào từ user chưa được validate trước
   khi xử lý không? Điều gì xảy ra nếu paidAmount > totalAmount?

3. MISSING FEATURE: Dựa vào tên các method và comment trong code,
   bạn thấy tính năng nào được đề cập nhưng CHƯA ĐƯỢC IMPLEMENT?

Với mỗi vấn đề: mô tả bug, test case để reproduce, và mức độ
nghiêm trọng (High/Medium/Low).
```

**Sau khi AI trả lời — highlight từng bug, hỏi team đánh giá:**

**Bug 1 — deleteTransaction() xóa thẳng, không reverse debt:**
Scroll đến đoạn comment trong code:
```java
// Warning: This implies reversing debt logic which is complex.
// For simple MVP, just delete.
```
> "Dev tự biết đây là sai nhưng vẫn để đó. Câu hỏi cho team:
> *Nếu không đọc code, bạn có thể phát hiện bug này bằng test case
> black-box không? Và nếu không phát hiện được, hệ quả là gì với
> dữ liệu công nợ của khách hàng?*"

**Bug 2 — handleDebtLogic() chạy sai điều kiện:**
> "AI phát hiện điều này. Nhưng câu hỏi quan trọng hơn là: AI có
> biết đây là *sai* không — hay chỉ mô tả code đang làm gì?
> *Chính bạn* mới là người biết business rule đúng phải là gì."

**Điểm mindset cần nói rõ:**
> "Đây là minh họa rõ nhất cho tư duy #2. AI đọc code và mô tả
> những gì nó thấy. Nhưng để *đánh giá* đúng hay sai, bạn cần
> hiểu nghiệp vụ. AI không thể thay bạn ở bước đó."

**Bug 3 — Thiếu validation paidAmount > totalAmount:**
> "Không có gì ngăn staff nhập paid = 2 triệu cho hóa đơn 1 triệu.
> Debt sẽ thành âm — quán đang nợ lại khách. Về mặt kỹ thuật code
> chạy được, nhưng về nghiệp vụ thì vô lý hoàn toàn."

---

### BƯỚC 6 — Tìm missing feature từ code [5 phút] *(nếu còn giờ)*
> 🧠#2 — *Mình là người kiểm chứng*

**Hành động:** Paste `ShiftClosing.java` vào Claude kèm prompt:

```
Đây là entity ShiftClosing trong cùng project. Nhìn vào cấu trúc
project, tính năng chốt ca (shift closing) có vẻ chưa hoàn thiện.

Dựa vào entity này và context của hệ thống, hãy:
1. Xác định những gì CÒN THIẾU để tính năng này hoạt động được.
2. Nếu feature này chưa có controller, QA có thể test được không?
   Test được những gì và không test được những gì?
3. Liệt kê các test case QA nên chuẩn bị sẵn để test ngay khi dev
   implement xong.

[NỘI DUNG ShiftClosing.java]
```

**Sau khi AI trả lời:**
> "AI xác định được feature này chưa implement đủ — chỉ có entity
> và repository, không có service và controller.
>
> Đây là tình huống rất thực tế: QA nhận bàn giao 'xong' nhưng
> thực ra không test được gì. *Với AI, bạn biết điều này trước khi
> ngồi test — thay vì mất 2 tiếng mới phát hiện."

---

## PHẦN KẾT [5 phút]

### Nhìn lại buổi demo qua lens tư duy:

> "Hôm nay chúng ta đã làm được nhiều thứ kỹ thuật. Nhưng tôi muốn
> nhìn lại từ góc độ khác."

Nhắc lại 3 khoảnh khắc cụ thể trong buổi:

> "**Lúc bước 1** — trước khi hỏi AI, tôi hỏi bạn thấy gì trong
> requirement. Đó không phải để kiểm tra — mà vì output của AI tốt
> nhất khi người hỏi đã *tư duy trước* về vấn đề đó rồi.
>
> **Lúc bước 2** — AI generate AC khá tốt, nhưng bạn là người biết
> nghiệp vụ nào đúng sai. AI không thay được bước đó.
>
> **Lúc bước 3** — bộ test case tốt ra từ lần hỏi thứ 2, thứ 3 —
> không phải lần đầu. Kỹ năng là biết nhìn output và thấy thiếu gì."

**Câu hỏi kết thúc cho team:**
> "Trong công việc hàng ngày của bạn, có bước nào bạn đang làm mà
> bạn nghĩ AI có thể giúp khuếch đại — không phải làm thay?
> Tuần tới hãy thử một lần và chia sẻ lại với team."

### Workflow mang về dùng ngay:

```
Nhận requirement thô
    ↓  "Mình đã biết gì? Cần AI giúp bước nào?"  ← Tư duy #1
    ↓  Prompt: Tìm điểm mờ + ambiguity
    ↓  Prompt: Generate US + AC
    ↓  "AC này đúng với nghiệp vụ thực tế không?"  ← Tư duy #2
    ↓  Prompt: Generate Test Cases
    ↓  "Còn thiếu gì? Hỏi thêm để tinh chỉnh"  ← Tư duy #3
    ↓
Nhận source code
    ↓  Prompt: Map branches → test cases còn thiếu
    ↓  Prompt: Tìm bug logic + missing validation
    ↓  "Bug này sai vì nghiệp vụ gì? AI có biết không?"  ← Tư duy #2
    ↓  Prompt: Tìm missing feature
```

---

## XỬ LÝ TÌNH HUỐNG NGOÀI KẾ HOẠCH

| Tình huống | Cách xử lý | Mindset liên quan |
|---|---|---|
| AI trả lời quá dài, mất focus | *"Tóm tắt lại 3 điểm quan trọng nhất"* | #3 — biết tinh chỉnh |
| AI generate sai nghiệp vụ | Dừng lại: *"Tại sao AI sai ở đây? AI thiếu thông tin gì?"* — đây là minh họa tốt nhất cho Hallucination | #2 — mình là người kiểm chứng |
| Team hỏi sâu về code | *"Câu hỏi hay — thử hỏi thẳng AI xem nó trả lời gì"* | #3 — đối thoại |
| Team hỏi "AI có thể thay QA không?" | *"Hôm nay bạn đã tự trả lời câu đó rồi — ở bước nào AI cần bạn nhất?"* | #2 |
| Demo chạy nhanh hơn dự kiến | Thêm: *"Generate thêm edge case liên quan đến timezone và đơn vị tiền tệ"* | #3 |
| Demo chậm hơn dự kiến | Bỏ Bước 6, kết thúc sau Bước 5 | — |
| AI cho output giống hệt lần trước | Thêm context cụ thể hơn về hệ thống: *"Đây là dấu hiệu mình cần cho AI biết thêm gì?"* | #1 |

---

## FILE THAM KHẢO NHANH

| Mục đích | File |
|---|---|
| Tư duy AI — nền tảng xuyên suốt | `sharing/AI_Mindset_Framework.md` |
| Input black-box | `docs/customer-requirements-raw.md` |
| So sánh kết quả | `docs/requirements-document.md` (US-005, US-006) |
| Input white-box chính | `backend/.../service/impl/TransactionServiceImpl.java` |
| Input white-box phụ | `backend/.../entity/ShiftClosing.java` |
| Prompt scripts đầy đủ | `docs/demo-prompts.md` *(sẽ tạo sau)* |
| Output mẫu | `docs/demo-output-samples.md` *(sẽ tạo sau)* |

---
