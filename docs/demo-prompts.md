# Demo Prompt Scripts — RMS QA Demo Session
**Dùng cùng với:** `demo-guide.md`
**Cách dùng:** Copy toàn bộ nội dung của từng khối prompt (bao gồm cả nội dung file đính kèm) và paste thẳng vào Claude Chat. Không cần chỉnh sửa gì thêm.

> **Lưu ý:** Bước 1–3 dùng chung một conversation trên Claude.
> Bước 4–6 mở NEW conversation mới.

---

## BLOCK 1: BLACK-BOX TESTING

---

### BƯỚC 1 — Phân tích yêu cầu, tìm điểm mờ

**→ Conversation mới. Paste toàn bộ đoạn dưới đây:**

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

---

# Yêu Cầu Phần Mềm Quản Lý Thu Chi
**Người viết:** Chủ chuỗi quán (khách hàng)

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

## Những thứ tôi KHÔNG cần (ít nhất là bây giờ)

- Quản lý menu, order, bàn ăn — tôi đã có phần mềm POS riêng rồi.
- Quản lý kho, nhập xuất tồn kho.
- Tính lương nhân viên.
- Kết nối với phần mềm kế toán khác như MISA hay QuickBooks.
- Chương trình khách hàng thân thiết, điểm thưởng.
```

---

### BƯỚC 2 — Generate User Story + Acceptance Criteria

**→ Tiếp tục conversation trên, paste prompt mới:**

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

---

### BƯỚC 3 — Generate Test Cases Black-box

**→ Tiếp tục conversation trên, paste prompt mới:**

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

---

## BLOCK 2: WHITE-BOX TESTING

---

### BƯỚC 4 — Map logic branches, tìm test case còn thiếu

**→ MỞ CONVERSATION MỚI. Paste toàn bộ đoạn dưới đây:**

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

---

package com.rms.service.impl;

import com.rms.dto.request.TransactionRequest;
import com.rms.dto.response.BranchResponse;
import com.rms.dto.response.PartnerResponse;
import com.rms.dto.response.TransactionResponse;
import com.rms.dto.response.UserResponse;
import com.rms.entity.*;
import com.rms.entity.enums.PaymentMethod;
import com.rms.entity.enums.TransactionType;
import com.rms.repository.*;
import com.rms.service.TransactionService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class TransactionServiceImpl implements TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;
    @Autowired
    private PartnerRepository partnerRepository;
    @Autowired
    private BranchRepository branchRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private DebtLogRepository debtLogRepository;

    @Override
    public Page<TransactionResponse> getTransactions(Long branchId, Long partnerId, Pageable pageable) {
        if (branchId == null && partnerId == null) {
            return transactionRepository.findAll(pageable).map(this::convertToResponse);
        }
        if (branchId != null && partnerId == null) {
            return transactionRepository.findByBranchId(branchId, pageable).map(this::convertToResponse);
        }
        if (branchId == null && partnerId != null) {
            return transactionRepository.findByPartnerId(partnerId, pageable).map(this::convertToResponse);
        }
        return transactionRepository.findByBranchIdAndPartnerId(branchId, partnerId, pageable).map(this::convertToResponse);
    }

    @Override
    public TransactionResponse getTransactionById(Long id) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        return convertToResponse(transaction);
    }

    @Override
    @Transactional
    public TransactionResponse createTransaction(TransactionRequest request) {
        Transaction transaction = new Transaction();
        BeanUtils.copyProperties(request, transaction);

        // Set User
        String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        transaction.setUser(user);

        // Set Branch
        if (request.getBranchId() != null) {
            Branch branch = branchRepository.findById(request.getBranchId())
                    .orElseThrow(() -> new RuntimeException("Branch not found"));
            transaction.setBranch(branch);
        } else {
            throw new RuntimeException("Branch is required");
        }

        // Set Partner
        if (request.getPartnerId() != null) {
            Partner partner = partnerRepository.findById(request.getPartnerId())
                    .orElseThrow(() -> new RuntimeException("Partner not found"));
            transaction.setPartner(partner);
        }

        // Save initial transaction
        Transaction savedTransaction = transactionRepository.save(transaction);

        // ---------------------------------------------------------
        // CORE LOGIC: Handle Debt if payment is partial or DEBT
        // ---------------------------------------------------------
        if (transaction.getPartner() != null) {
             handleDebtLogic(savedTransaction);
        }

        return convertToResponse(savedTransaction);
    }

    private void handleDebtLogic(Transaction transaction) {
        BigDecimal total = transaction.getTotalAmount();
        BigDecimal paid = transaction.getPaidAmount();
        BigDecimal debtDelta = BigDecimal.ZERO;

        TransactionType type = transaction.getTransactionType();

        if (type == TransactionType.SALE) {
            debtDelta = total.subtract(paid);
        } else if (type == TransactionType.EXPENSE) {
            debtDelta = paid.subtract(total);
        } else if (type == TransactionType.DEBT_COLLECTION) {
            debtDelta = paid.negate();
        } else if (type == TransactionType.DEBT_REPAYMENT) {
            debtDelta = paid;
        }

        if (debtDelta.compareTo(BigDecimal.ZERO) != 0) {
            Partner partner = transaction.getPartner();
            BigDecimal oldDebt = partner.getCurrentDebt();
            BigDecimal newDebt = oldDebt.add(debtDelta);

            partner.setCurrentDebt(newDebt);
            partnerRepository.save(partner);

            DebtLog log = new DebtLog();
            log.setPartner(partner);
            log.setTransaction(transaction);
            log.setAmountChange(debtDelta);
            log.setBalanceAfter(newDebt);
            log.setCreatedAt(LocalDateTime.now());
            debtLogRepository.save(log);
        }
    }

    @Override
    @Transactional
    public void deleteTransaction(Long id) {
        // Warning: This implies reversing debt logic which is complex.
        // For simple MVP, just delete. Real system needs "Void" transaction.
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        transactionRepository.delete(transaction);
    }

    private TransactionResponse convertToResponse(Transaction transaction) {
        TransactionResponse response = new TransactionResponse();
        BeanUtils.copyProperties(transaction, response);
        if (transaction.getBranch() != null) {
             BranchResponse b = new BranchResponse();
             BeanUtils.copyProperties(transaction.getBranch(), b);
             response.setBranch(b);
        }
        if (transaction.getUser() != null) {
            UserResponse u = new UserResponse();
            BeanUtils.copyProperties(transaction.getUser(), u);
            response.setUser(u);
        }
        if (transaction.getPartner() != null) {
            PartnerResponse p = new PartnerResponse();
            BeanUtils.copyProperties(transaction.getPartner(), p);
            response.setPartner(p);
        }
        return response;
    }
}
```

---

### BƯỚC 5 — Tìm bug và logic sai

**→ Tiếp tục conversation trên, paste prompt mới:**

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

---

### BƯỚC 6 — Tìm missing feature từ code *(nếu còn giờ)*

**→ Tiếp tục conversation trên, paste prompt mới:**

```
Đây là entity ShiftClosing trong cùng project. Nhìn vào cấu trúc
project, tính năng chốt ca (shift closing) có vẻ chưa hoàn thiện.

Dựa vào entity này và context của hệ thống, hãy:
1. Xác định những gì CÒN THIẾU để tính năng này hoạt động được.
2. Nếu feature này chưa có controller, QA có thể test được không?
   Test được những gì và không test được những gì?
3. Liệt kê các test case QA nên chuẩn bị sẵn để test ngay khi dev
   implement xong.

---

package com.rms.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "shift_closings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ShiftClosing {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "branch_id")
    private Branch branch;

    @ManyToOne
    @JoinColumn(name = "staff_id")
    private User staff;

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    @Column(precision = 19, scale = 4)
    private BigDecimal systemCash;

    @Column(precision = 19, scale = 4)
    private BigDecimal actualCash;

    @Column(precision = 19, scale = 4)
    private BigDecimal difference;

    @Column(columnDefinition = "TEXT")
    private String explanation;
}
```

---

## GHI CHÚ KHI DÙNG

- Nếu Claude trả lời quá dài: *"Tóm tắt lại 3 điểm quan trọng nhất"*
- Nếu cần output ngắn gọn hơn: *"Trả lời ngắn gọn hơn, chỉ giữ các điểm có giá trị nhất với QA"*
- Nếu AI sai nghiệp vụ: Giải thích rule đúng rồi hỏi lại — đây là moment tốt để minh họa tư duy #2 và #3
- Nếu team muốn hỏi thêm: Để họ tự gõ vào Claude — đây là moment tốt nhất để minh họa tư duy #3
