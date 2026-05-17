# Yêu Cầu Phần Mềm Quản Lý Thu Chi
**Người viết:** Chủ chuỗi quán (khách hàng)
**Ngày:** Tháng 5, 2025

---

## Tôi đang gặp vấn đề gì?

Tôi đang có 3 chi nhánh quán ăn. Mỗi chi nhánh có nhân viên riêng,
thu tiền riêng, chi tiêu riêng. Vấn đề là tôi không có cách nào biết
được tổng thể mình đang lời hay lỗ, trừ khi cuối tháng ngồi tổng hợp
hết tất cả lại — mà việc đó tốn rất nhiều thời gian và hay bị sai.

Cụ thể hơn thì tôi đang gặp mấy vấn đề này:

- Nhân viên ghi doanh thu bằng giấy hoặc file Excel, mỗi người ghi
  một kiểu, cuối ngày tổng hợp rất mệt và hay bị thiếu.
- Tôi không biết hôm nay quán A thu bao nhiêu tiền mặt, còn bao nhiêu
  tiền trong két — phải gọi điện hỏi từng nơi.
- Có một số khách hàng mua hàng rồi trả tiền sau (nợ). Nhân viên ghi
  vào sổ tay nhưng hay thất lạc, không biết ai đang nợ bao nhiêu,
  nợ từ khi nào.
- Tương tự với nhà cung cấp — tôi nhập hàng rồi trả tiền sau nhưng
  không có chỗ theo dõi đang còn nợ bao nhiêu.
- Nhân viên thu tiền nhưng khi chốt ca lại thiếu hụt, không biết tiền
  đi đâu, cũng không ai giải thích.
- Nhân viên chi tiền mặt để mua đồ lặt vặt (đá cây, gas...) nhưng
  không có chứng từ, tôi không kiểm soát được.

---

## Tôi muốn phần mềm làm được gì?

### Phần 1 — Theo dõi doanh thu mỗi ngày

Khi bán hàng xong, nhân viên tại quán nhập vào điện thoại tổng tiền
của giao dịch đó và khách trả bằng cách nào: tiền mặt, chuyển khoản,
hay nợ (khách chưa trả).

Nếu khách nợ thì phần mềm tự động ghi nợ vào tài khoản của khách đó
cho tôi — không cần nhân viên phải ghi thêm vào đâu nữa.

Khách cũng có thể trả một phần. Ví dụ: hóa đơn 1 triệu, khách trả
trước 500k, còn lại 500k nợ — phần mềm ghi nhận hết.

### Phần 2 — Chốt ca cuối ngày

Cuối ca, nhân viên đếm tiền mặt trong két rồi nhập số tiền thực tế
vào phần mềm. Phần mềm tự tính xem theo lý thuyết két phải có bao
nhiêu tiền (dựa trên doanh thu và các khoản chi đã nhập trong ca).

Nếu số thực tế và số lý thuyết không khớp — dù thừa hay thiếu —
nhân viên phải giải thích lý do thì mới chốt ca được. Tôi muốn mọi
thứ được ghi lại rõ ràng, không ai có thể chốt ca mà bỏ qua chênh
lệch mà không giải thích.

Sau khi chốt ca rồi thì không được sửa nữa.

### Phần 3 — Ghi chi phí

**Chi phí nhỏ tại quán (nhân viên ghi):**
Khi nhân viên dùng tiền mặt mua đồ lặt vặt, họ phải chụp hóa đơn
và nhập vào phần mềm. Không có hóa đơn thì không được ghi chi phí.
Tôi cần ảnh hóa đơn đính kèm để kiểm tra sau.

**Chi phí lớn (kế toán ghi):**
Các khoản như tiền thuê mặt bằng, lương nhân viên, chi phí marketing
thì kế toán nhập vào, không phải nhân viên quán.

Tôi muốn phân biệt được: chi phí nào là tiền mua nguyên vật liệu
(giá vốn), chi phí nào là chi phí vận hành (như lương, điện, thuê
mặt bằng). Quan trọng vì ảnh hưởng đến báo cáo lợi nhuận.

Kế toán cũng cần có thể xem lại và duyệt các khoản chi nhỏ do nhân
viên nộp — nếu sai thì từ chối và ghi lý do.

### Phần 4 — Quản lý công nợ

Tôi cần có một danh sách tất cả khách hàng và nhà cung cấp, mỗi
người hiện đang nợ tôi bao nhiêu hoặc tôi đang nợ họ bao nhiêu.

**Khách nợ tôi (khoản thu):**
Khi bán hàng mà khách chưa trả → phần mềm tự ghi vào công nợ của
khách đó. Khi khách trả tiền sau → nhập vào, công nợ giảm tương ứng,
và tiền mặt hoặc tài khoản ngân hàng của quán tăng lên.

**Tôi nợ nhà cung cấp (khoản chi):**
Khi nhập hàng mà chưa trả tiền → ghi vào công nợ nhà cung cấp. Khi
trả tiền cho họ → nhập vào, công nợ giảm, tiền trong két/tài khoản
cũng giảm.

**Trường hợp đặc biệt:**
Có một số đối tác vừa là khách hàng vừa là nhà cung cấp — ví dụ anh
A vừa mua hàng từ tôi vừa cung cấp nguyên liệu cho tôi. Nếu cả hai
bên đều đang nợ nhau thì tôi muốn có thể trừ qua lại cho tiện, không
cần chuyển tiền qua lại.

Tôi cũng có thể đặt hạn mức tín dụng cho từng khách — tức là khách
này chỉ được nợ tối đa bao nhiêu thôi.

### Phần 5 — Báo cáo và tổng quan

**Màn hình tổng quan (dành cho tôi — chủ quán):**
Tôi muốn mở ứng dụng lên là thấy ngay: hôm nay thu bao nhiêu, chi
bao nhiêu, lời lỗ ước tính bao nhiêu. Có thể xem từng chi nhánh
riêng hoặc xem tổng tất cả.

**Báo cáo lãi lỗ:**
Kế toán cần xem được báo cáo lãi lỗ theo tháng hoặc theo khoảng
thời gian tự chọn: tổng doanh thu là bao nhiêu, trừ đi giá vốn,
trừ đi chi phí vận hành, còn lại là lợi nhuận (hoặc lỗ). Xuất được
ra file Excel hoặc PDF để lưu trữ.

Lưu ý: tiền thu nợ từ khách không phải là doanh thu, và tiền trả nợ
nhà cung cấp không phải là chi phí — hai khoản này không được tính
vào báo cáo lãi lỗ.

**Báo cáo công nợ:**
Tôi muốn thấy được danh sách ai đang nợ tôi, nợ bao nhiêu, và đã
nợ bao lâu rồi (dưới 1 tháng, 1–2 tháng, 2–3 tháng, trên 3 tháng).
Những khoản nợ lâu cần được highlight để tôi biết mà đòi.

---

## Ai sẽ dùng phần mềm này?

**Tôi (chủ quán / người quản lý):**
Xem tổng quan tất cả chi nhánh. Xem báo cáo. Không cần nhập liệu nhiều.

**Kế toán:**
Nhập chi phí lớn, duyệt chi phí nhỏ của nhân viên, xem báo cáo,
quản lý công nợ, xuất báo cáo.

**Nhân viên tại quán:**
Dùng điện thoại để nhập doanh thu, nhập chi phí nhỏ (kèm ảnh hóa
đơn), chốt ca. Chỉ thấy dữ liệu của chi nhánh mình — không được xem
chi nhánh khác, không được sửa hay xóa giao dịch đã lưu.

---

## Một số điều tôi đặc biệt muốn

- Giao diện điện thoại phải dễ dùng, nhập tiền nhanh. Nhân viên
  không rành công nghệ lắm nên phải đơn giản.
- Nếu mất mạng thì ứng dụng vẫn cho nhập trước, khi có mạng lại
  thì tự đồng bộ.
- Mọi giao dịch sau khi lưu không được sửa trực tiếp — nếu nhập
  sai thì phải tạo bút toán điều chỉnh, không được xóa hay sửa số
  cũ. Tôi cần điều này để tránh gian lận.
- Khi admin sửa hoặc xóa bất cứ thứ gì, phải có log ghi lại ai làm,
  làm lúc nào, thay đổi gì — để kế toán kiểm tra được.

---

## Những thứ tôi KHÔNG cần (ít nhất là bây giờ)

- Quản lý menu, order, bàn ăn — tôi đã có phần mềm POS riêng rồi.
- Quản lý kho, nhập xuất tồn kho.
- Tính lương nhân viên.
- Kết nối với phần mềm kế toán khác như MISA hay QuickBooks.
- Chương trình khách hàng thân thiết, điểm thưởng.

---
