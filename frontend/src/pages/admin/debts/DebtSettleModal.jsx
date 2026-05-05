import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Select, Button, message, Divider } from 'antd';
import transactionApi from '@/api/transactionApi';
import MoneyInput from '@/components/common/MoneyInput';
import { useSelector } from 'react-redux';

const { Option } = Select;
const { TextArea } = Input;

const DebtSettleModal = ({ partner, visible, onCancel, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const { currentBranch } = useSelector(state => state.auth);

    useEffect(() => {
        if (visible && partner) {
            const isReceivable = partner.currentDebt > 0;
            form.setFieldsValue({
                partnerId: partner.id,
                // If debt > 0, we need to collect (DEBT_COLLECTION). If debt < 0, we repay (DEBT_REPAYMENT).
                transactionType: isReceivable ? 'DEBT_COLLECTION' : 'DEBT_REPAYMENT',
                totalAmount: Math.abs(partner.currentDebt),
                paidAmount: Math.abs(partner.currentDebt), // Default to full settlement
                paymentMethod: 'CASH',
                branchId: currentBranch?.id
            });
        }
    }, [visible, partner, currentBranch, form]);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            // Logic: A settlement is essentially a transaction with specific type
            // Determine type based on selection
            await transactionApi.create({
                ...values,
                // Ensure paid amount matches what is entered (or total amount for settlement usually implies cash paid)
            });
            message.success('Settlement recorded successfully');
            onSuccess();
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to settle debt');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title={`Settle Debt: ${partner?.name}`}
            open={visible}
            onCancel={onCancel}
            footer={null}
            destroyOnHidden
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item name="branchId" hidden><Input /></Form.Item>
                <Form.Item name="partnerId" hidden><Input /></Form.Item>

                <Form.Item name="transactionType" label="Settlement Type">
                    <Select disabled>
                        <Option value="DEBT_COLLECTION">Collect Money (Thu nợ)</Option>
                        <Option value="DEBT_REPAYMENT">Repay Money (Trả nợ)</Option>
                    </Select>
                </Form.Item>

                <Form.Item name="totalAmount" label="Total Debt Amount" hidden>
                    <MoneyInput disabled />
                </Form.Item>

                <Form.Item
                    name="paidAmount"
                    label="Amount to Settle (Cash/Bank)"
                    rules={[{ required: true, message: 'Please enter amount' }]}
                >
                    <MoneyInput autoFocus />
                </Form.Item>

                <Form.Item name="paymentMethod" label="Payment Method">
                    <Select>
                        <Option value="CASH">Cash</Option>
                        <Option value="BANK">Bank Transfer</Option>
                    </Select>
                </Form.Item>

                <Form.Item name="notes" label="Notes">
                    <TextArea rows={2} placeholder="Optional notes..." />
                </Form.Item>

                <div className="flex justify-end gap-2">
                    <Button onClick={onCancel}>Cancel</Button>
                    <Button type="primary" htmlType="submit" loading={loading}>
                        Record Settlement
                    </Button>
                </div>
            </Form>
        </Modal>
    );
};

export default DebtSettleModal;
