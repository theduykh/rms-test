# REQUIREMENTS DOCUMENT
## F&B Chain Revenue & Debt Management System

| Field | Detail |
|---|---|
| **Document Type** | BRD + User Stories + Test Cases |
| **Version** | 1.0 |
| **Status** | Draft |
| **Last Updated** | 2025 |
| **Prepared By** | Business Analysis Team |

---

# PART 1: BUSINESS REQUIREMENTS DOCUMENT (BRD)

---

## 1. Executive Summary

This document defines the business and functional requirements for an internal **Revenue & Debt Management System** designed for F&B (Food & Beverage) chain operators. The system serves as a centralized "Digital Ledger" that enables owners, accountants, and staff to track cash flow, manage accounts receivable/payable, and generate accurate Profit & Loss (P&L) reports across multiple branches — without the complexity of full ERP or POS systems.

---

## 2. Business Context & Problem Statement

### 2.1 Current Problems
| # | Problem | Impact |
|---|---|---|
| P-01 | Revenue and expenses are tracked manually (paper/spreadsheet) per branch | High risk of data loss, errors, and fraud |
| P-02 | No centralized view of cash position across branches | Owner cannot make informed decisions |
| P-03 | Debt to/from customers and suppliers is untracked | Bad debts accumulate unnoticed |
| P-04 | No audit trail for financial transactions | Accountability gaps |
| P-05 | Shift closing discrepancies go unresolved | Cash leakage |

### 2.2 Business Objectives
| # | Objective | Priority |
|---|---|---|
| BO-01 | Provide a single source of truth for all cash flow across all branches | High |
| BO-02 | Enable real-time P&L visibility for owners | High |
| BO-03 | Enforce accountability through mandatory evidence upload and audit logs | High |
| BO-04 | Track and age all outstanding debts (receivable & payable) | High |
| BO-05 | Support structured shift-closing to eliminate cash discrepancies | Medium |

---

## 3. Stakeholders

| Role | Description | System Access Level |
|---|---|---|
| **ADMIN / OWNER** | Business owner or chain manager | Full access across all branches |
| **ACCOUNTANT** | Finance staff at head office | Full view, approve/reconcile, export reports |
| **STAFF** | Branch-level employees (cashier, server) | Own branch only; entry-only, no edit/delete |

---

## 4. Scope

### 4.1 In Scope
- Multi-branch financial data management
- Revenue recording (cash, bank transfer, credit/debt)
- Expense recording with receipt evidence
- Debt lifecycle management (create, collect, repay, offset)
- Shift closing with cash reconciliation
- P&L reporting, cash ledger, debt aging reports
- Role-based access control per branch

### 4.2 Out of Scope
- Detailed menu/order management (POS functionality)
- Inventory management
- HR and payroll processing
- Integration with third-party accounting software (e.g., QuickBooks, MISA)
- Customer loyalty programs

---

## 5. Functional Requirements

### 5.1 Branch & User Management

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The system shall support multiple branches, each uniquely identified by a `BranchID` | Must Have |
| FR-02 | The system shall enforce data isolation — STAFF can only access data belonging to their assigned branch | Must Have |
| FR-03 | The system shall support three roles: ADMIN/OWNER, ACCOUNTANT, STAFF | Must Have |
| FR-04 | ADMIN/OWNER shall be able to view consolidated data across all branches | Must Have |
| FR-05 | All data modifications (edit/delete) by ADMIN shall be logged with user ID, timestamp, and reason | Must Have |

### 5.2 Revenue Management

| ID | Requirement | Priority |
|---|---|---|
| FR-06 | STAFF shall be able to record a sale by entering the total invoice amount | Must Have |
| FR-07 | STAFF shall be able to optionally enter basic line items for a sale | Should Have |
| FR-08 | Each sale transaction must have a payment method: CASH, BANK, or DEBT | Must Have |
| FR-09 | When payment method is DEBT and a `partner_id` is provided, the system shall increase the partner's `Receivable` balance | Must Have |
| FR-10 | The system shall support partial payment (e.g., pay 500k now, owe 500k) | Must Have |

### 5.3 Shift Closing

| ID | Requirement | Priority |
|---|---|---|
| FR-11 | STAFF shall initiate a shift closing by entering the physically counted cash amount | Must Have |
| FR-12 | The system shall calculate expected cash as: `Opening Cash + Cash In - Cash Out` | Must Have |
| FR-13 | The system shall compute and display the discrepancy (surplus or shortage) | Must Have |
| FR-14 | If a discrepancy exists, STAFF must enter a mandatory explanation before closing the shift | Must Have |
| FR-15 | Shift closing records shall be immutable after submission | Must Have |

### 5.4 Expense Management

| ID | Requirement | Priority |
|---|---|---|
| FR-16 | STAFF shall be able to create a petty cash voucher for small on-site expenses | Must Have |
| FR-17 | A receipt photo upload is mandatory when creating a petty cash voucher | Must Have |
| FR-18 | ACCOUNTANT shall be able to enter head-office expenses (rent, marketing, payroll) | Must Have |
| FR-19 | Every expense must be classified as either COGS (Cost of Goods Sold) or OPEX (Operating Expense) | Must Have |
| FR-20 | ACCOUNTANT shall be able to mark an expense as verified/approved | Must Have |

### 5.5 Debt Management

| ID | Requirement | Priority |
|---|---|---|
| FR-21 | The system shall maintain a partner registry for both customers and suppliers | Must Have |
| FR-22 | A partner may be of type: CUSTOMER, SUPPLIER, or BOTH | Must Have |
| FR-23 | A credit limit may be set per partner | Should Have |
| FR-24 | When a sale is `DEBT`, the system shall auto-create a `debt_log` entry and increase partner's receivable | Must Have |
| FR-25 | When a purchase/goods receipt is `DEBT`, the system shall increase partner's payable | Must Have |
| FR-26 | A DEBT_COLLECTION transaction shall decrease receivable and increase cash/bank balance | Must Have |
| FR-27 | A DEBT_REPAYMENT transaction shall decrease payable and decrease cash/bank balance | Must Have |
| FR-28 | The system shall support debt offsetting for partners of type BOTH | Should Have |
| FR-29 | All debt changes must be recorded in `debt_logs` with balance before and after | Must Have |

### 5.6 Reporting & Dashboard

| ID | Requirement | Priority |
|---|---|---|
| FR-30 | The owner dashboard shall display revenue, expenses, and estimated profit by day/month | Must Have |
| FR-31 | The system shall generate a P&L Report: `Revenue - (COGS + OPEX)` | Must Have |
| FR-32 | The system shall provide a Cash Ledger showing real-time cash in/out per branch register | Must Have |
| FR-33 | The system shall generate a Debt Aging Report listing all partners with outstanding balances and overdue duration | Must Have |
| FR-34 | ACCOUNTANT and ADMIN shall be able to export reports | Should Have |

---

## 6. Non-Functional Requirements

| ID | Requirement | Category |
|---|---|---|
| NFR-01 | All monetary values must use `BigDecimal` (minimum 4 decimal places) to prevent rounding errors | Data Integrity |
| NFR-02 | Transaction creation (sale, expense, debt) must be atomic — all related records update or none do | Consistency |
| NFR-03 | API endpoints must be secured with JWT tokens; all requests authenticated | Security |
| NFR-04 | STAFF queries must be automatically scoped to their `branch_id` at the service layer | Security |
| NFR-05 | The mobile UI must support touch-optimized inputs with automatic currency formatting (e.g., 1,000,000) | Usability |
| NFR-06 | When offline, the app shall save form inputs to `localStorage` and sync when connectivity is restored | Availability |
| NFR-07 | All financial transaction records must be immutable once created (no direct edit; correction via reversal) | Audit |
| NFR-08 | The system must log every create/edit/delete action with actor ID, timestamp, and change detail | Audit |

---

## 7. Business Rules

| ID | Rule |
|---|---|
| BR-01 | A DEBT_COLLECTION transaction increases cash/bank but does **not** count as Sales Revenue in P&L |
| BR-02 | A DEBT_REPAYMENT transaction decreases cash/bank but does **not** count as an Expense in P&L |
| BR-03 | STAFF cannot edit or delete a transaction after it has been saved |
| BR-04 | A petty cash voucher without a receipt image cannot be submitted |
| BR-05 | A shift cannot be closed if the cash discrepancy field is non-zero and no explanation has been entered |
| BR-06 | `current_debt` in the partners table is positive when the partner owes the business, and negative when the business owes the partner |
| BR-07 | Debt offset between receivable and payable is only allowed for partners of type `BOTH` |

---

---

# PART 2: USER STORIES

---

## Epic 1: Branch & User Management

---

### US-001 — View All Branches (Admin)

> **As an** ADMIN/OWNER,
> **I want to** view financial summaries for all branches in one place,
> **So that** I can monitor overall business performance without switching accounts.

**Acceptance Criteria:**
- [ ] AC-001-1: The dashboard displays a list of all branches with their names and total revenue for the current month.
- [ ] AC-001-2: Admin can filter the view by a specific branch or view all branches combined.
- [ ] AC-001-3: All monetary figures are formatted with thousand separators.

---

### US-002 — Branch Data Isolation (Staff)

> **As a** STAFF member,
> **I want to** only see data for my assigned branch,
> **So that** I cannot access or accidentally modify data from other branches.

**Acceptance Criteria:**
- [ ] AC-002-1: After login, STAFF can only see transactions, reports, and shift data tied to their `branch_id`.
- [ ] AC-002-2: API calls made by a STAFF token automatically filter by their branch; no manual branch selection is possible.
- [ ] AC-002-3: Attempting to query another branch's data returns HTTP 403 Forbidden.

---

### US-003 — Audit Log for Admin Actions

> **As an** ACCOUNTANT,
> **I want to** review a log of all edits and deletions made by ADMIN,
> **So that** I can ensure data integrity and detect unauthorized changes.

**Acceptance Criteria:**
- [ ] AC-003-1: Every ADMIN edit/delete action creates a log entry with: actor user ID, action type, affected record ID, old value, new value, and timestamp.
- [ ] AC-003-2: Audit logs are read-only and cannot be modified by any user including ADMIN.
- [ ] AC-003-3: Logs are filterable by date range, actor, and record type.

---

## Epic 2: Revenue Management

---

### US-004 — Record a Cash Sale (Staff - Mobile)

> **As a** STAFF member at a branch,
> **I want to** quickly record a cash sale by entering the total amount,
> **So that** the revenue is captured immediately without needing to itemize every dish.

**Acceptance Criteria:**
- [ ] AC-004-1: The "New Sale" form accepts: total amount (required), notes (optional), and payment method (required).
- [ ] AC-004-2: The currency input field auto-formats numbers as the user types (e.g., "1000000" → "1,000,000").
- [ ] AC-004-3: On save, a `SALE` transaction is created with `payment_method = CASH` and `paid_amount = total_amount`.
- [ ] AC-004-4: The transaction appears immediately in the branch's transaction list.

---

### US-005 — Record a Credit Sale (Staff)

> **As a** STAFF member,
> **I want to** record a sale where the customer pays on credit (debt),
> **So that** the outstanding amount is tracked against their account automatically.

**Acceptance Criteria:**
- [ ] AC-005-1: When `payment_method = DEBT` is selected, a partner search field appears and is required.
- [ ] AC-005-2: The system supports partial payment: `paid_amount` can be less than `total_amount`.
- [ ] AC-005-3: On save, the partner's `current_debt` increases by `(total_amount - paid_amount)`.
- [ ] AC-005-4: A corresponding entry is written to `debt_logs` with the balance before and after.
- [ ] AC-005-5: The transaction and debt update occur atomically (either both succeed or neither does).

---

### US-006 — Close a Shift (Staff)

> **As a** STAFF member,
> **I want to** close my shift by entering the actual cash in the register,
> **So that** any cash discrepancies are formally recorded and explained.

**Acceptance Criteria:**
- [ ] AC-006-1: The shift closing screen shows: system-calculated cash, an input for actual cash counted, and the computed difference.
- [ ] AC-006-2: System cash is calculated as: `Opening Cash + total CASH sales - total CASH expenses` for the shift period.
- [ ] AC-006-3: If the difference is non-zero (surplus or shortage), the explanation field becomes required.
- [ ] AC-006-4: The shift cannot be submitted without an explanation when a discrepancy exists.
- [ ] AC-006-5: Once submitted, the shift closing record is locked and cannot be edited.

---

## Epic 3: Expense Management

---

### US-007 — Submit a Petty Cash Voucher (Staff)

> **As a** STAFF member,
> **I want to** submit a petty cash voucher for small purchases (e.g., ice, gas),
> **So that** these expenses are recorded with supporting evidence.

**Acceptance Criteria:**
- [ ] AC-007-1: The petty cash form requires: amount, expense category (COGS or OPEX), description, and a receipt photo.
- [ ] AC-007-2: The submit button is disabled if no receipt photo has been uploaded.
- [ ] AC-007-3: Accepted image formats: JPG, PNG, HEIC. Maximum file size: 10 MB.
- [ ] AC-007-4: On save, a transaction of type `EXPENSE` with `payment_method = CASH` is created.
- [ ] AC-007-5: The uploaded image URL is saved in `evidence_image_url`.

---

### US-008 — Record Head-Office Expenses (Accountant)

> **As an** ACCOUNTANT,
> **I want to** enter large recurring expenses such as rent, payroll, or marketing spend,
> **So that** these are reflected accurately in the P&L report.

**Acceptance Criteria:**
- [ ] AC-008-1: The accountant expense form allows selecting: branch, expense category (COGS/OPEX), amount, payment method, date, and notes.
- [ ] AC-008-2: Payroll and rent are classified under OPEX; raw material purchases under COGS.
- [ ] AC-008-3: On save, the transaction is created with `is_verified = TRUE` (pre-approved by accountant).

---

### US-009 — Approve a Petty Cash Voucher (Accountant)

> **As an** ACCOUNTANT,
> **I want to** review and approve petty cash vouchers submitted by staff,
> **So that** I can verify legitimacy before they are counted in the P&L.

**Acceptance Criteria:**
- [ ] AC-009-1: ACCOUNTANT can view a list of unverified expense transactions with `is_verified = FALSE`.
- [ ] AC-009-2: Each item displays: branch, staff name, amount, category, description, and receipt image.
- [ ] AC-009-3: ACCOUNTANT can approve (set `is_verified = TRUE`) or reject (add rejection note) each voucher.
- [ ] AC-009-4: Rejected vouchers are flagged and the submitting staff member is notified.

---

## Epic 4: Debt Management

---

### US-010 — Add a New Partner (Accountant/Admin)

> **As an** ACCOUNTANT,
> **I want to** add customers and suppliers to the partner registry,
> **So that** their debt balances can be tracked over time.

**Acceptance Criteria:**
- [ ] AC-010-1: The partner form requires: name, type (CUSTOMER / SUPPLIER / BOTH), and phone number.
- [ ] AC-010-2: Credit limit is an optional field; if left blank, no limit is enforced.
- [ ] AC-010-3: Duplicate partner names (same name + phone) trigger a warning before saving.
- [ ] AC-010-4: A newly created partner starts with `current_debt = 0`.

---

### US-011 — Collect a Debt Payment (Accountant/Staff)

> **As an** ACCOUNTANT,
> **I want to** record when a customer repays their outstanding debt,
> **So that** their balance is reduced and our cash position is updated.

**Acceptance Criteria:**
- [ ] AC-011-1: DEBT_COLLECTION form requires: partner (required), amount, payment method (CASH or BANK), date.
- [ ] AC-011-2: On save, `current_debt` of the partner decreases by the collected amount.
- [ ] AC-011-3: The cash or bank balance of the branch increases by the collected amount.
- [ ] AC-011-4: A `debt_log` entry is created with `amount_change` (negative) and updated `balance_after`.
- [ ] AC-011-5: This transaction does **not** appear as revenue in the P&L report.

---

### US-012 — Repay a Supplier Debt (Accountant)

> **As an** ACCOUNTANT,
> **I want to** record payments made to suppliers for outstanding invoices,
> **So that** our payable balance and cash position are accurately reflected.

**Acceptance Criteria:**
- [ ] AC-012-1: DEBT_REPAYMENT form requires: partner (required, must be SUPPLIER or BOTH), amount, payment method, date.
- [ ] AC-012-2: On save, the supplier's `current_debt` increases (becomes less negative / moves toward zero) by the repaid amount.
- [ ] AC-012-3: The branch's cash or bank balance decreases by the repaid amount.
- [ ] AC-012-4: This transaction does **not** appear as an expense in the P&L report.

---

### US-013 — Offset Debt Between Receivable and Payable (Accountant)

> **As an** ACCOUNTANT,
> **I want to** offset the debt for a partner who is both a customer and a supplier,
> **So that** we only track the net balance rather than two separate figures.

**Acceptance Criteria:**
- [ ] AC-013-1: Debt offset is only available for partners with type = `BOTH`.
- [ ] AC-013-2: The system displays current receivable and current payable amounts for the selected partner.
- [ ] AC-013-3: ACCOUNTANT enters the offset amount; it cannot exceed the smaller of the two balances.
- [ ] AC-013-4: After offset, both receivable and payable are reduced by the offset amount with corresponding `debt_log` entries.
- [ ] AC-013-5: A confirmation dialog is shown before the offset is finalized.

---

## Epic 5: Reporting & Dashboard

---

### US-014 — View Owner Dashboard

> **As an** OWNER,
> **I want to** see a real-time dashboard with revenue, expenses, and profit,
> **So that** I can make quick business decisions without generating formal reports.

**Acceptance Criteria:**
- [ ] AC-014-1: Dashboard shows today's revenue, today's expenses, and today's estimated profit.
- [ ] AC-014-2: Dashboard shows a monthly trend chart (bar or line) for revenue vs. expenses.
- [ ] AC-014-3: Dashboard data updates within 60 seconds of a new transaction being created.
- [ ] AC-014-4: ADMIN can toggle between "All Branches" and a specific branch view.

---

### US-015 — Generate P&L Report (Accountant/Admin)

> **As an** ACCOUNTANT,
> **I want to** generate a Profit & Loss report for a selected date range,
> **So that** I can analyze the business's financial performance in detail.

**Acceptance Criteria:**
- [ ] AC-015-1: Report parameters: date range (required), branch (all or specific).
- [ ] AC-015-2: Report displays: Total Revenue, COGS, Gross Profit, OPEX, Net Profit/Loss.
- [ ] AC-015-3: Formula applied: `Net Profit = Total Revenue - COGS - OPEX`.
- [ ] AC-015-4: DEBT_COLLECTION and DEBT_REPAYMENT transactions are excluded from revenue and expense lines.
- [ ] AC-015-5: Report can be exported as CSV or PDF.

---

### US-016 — View Debt Aging Report (Accountant)

> **As an** ACCOUNTANT,
> **I want to** see a debt aging report for all partners,
> **So that** I can identify overdue accounts and take collection action.

**Acceptance Criteria:**
- [ ] AC-016-1: Report lists each partner with outstanding balance, broken down by age buckets: 0–30 days, 31–60 days, 61–90 days, 90+ days.
- [ ] AC-016-2: Partners with balance = 0 are excluded by default but can be included via a toggle.
- [ ] AC-016-3: Report is sortable by partner name, total balance, and longest overdue bucket.
- [ ] AC-016-4: Clicking a partner row navigates to their full debt history (`debt_logs`).

---
