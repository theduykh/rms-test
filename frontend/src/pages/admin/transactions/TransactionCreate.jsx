import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Select, Button, DatePicker, message, Divider, Typography, Row, Col } from 'antd';
import { SaveOutlined, PlusOutlined } from '@ant-design/icons';
import MoneyInput from '@/components/common/MoneyInput';
import partnerApi from '@/api/partnerApi';
import transactionApi from '@/api/transactionApi';
import PartnerCreateModal from '@/pages/admin/partners/PartnerCreateModal';
import dayjs from 'dayjs';
import { useSelector } from 'react-redux';

const { Option } = Select;
const { TextArea } = Input;

const TransactionCreate = ({ visible, onCancel, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [partners, setPartners] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState('CASH');
    const { currentBranch, user } = useSelector((state) => state.auth);

    // Partner Create Modal State
    const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);

    useEffect(() => {
        if (visible) {
            // Reset form when opening
            form.resetFields();
            form.setFieldsValue({
                transactionType: 'SALE',
                paymentMethod: 'CASH',
                transactionDate: dayjs(),
                paidAmount: 0,
                branchId: currentBranch?.id
            });
            setPaymentMethod('CASH');
            fetchPartners();
        }
    }, [visible, currentBranch, form]);

    const fetchPartners = async () => {
        try {
            const data = await partnerApi.getAll();
            setPartners(data);
        } catch (error) {
            console.error("Failed to load partners");
        }
    };

    const handlePartnerSuccess = (newPartner) => {
        setPartners([...partners, newPartner]);
        form.setFieldsValue({ partnerId: newPartner.id });
        setIsPartnerModalOpen(false);
        message.success(`Partner ${newPartner.name} added and selected.`);
    };

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            await transactionApi.create({
                ...values,
                paidAmount: values.paymentMethod === 'DEBT' ? 0 : (values.paidAmount ?? values.totalAmount)
            });
            message.success('Transaction created successfully');
            onSuccess(); // Trigger parent refresh (e.g. reload page or list)
            onCancel(); // Close modal
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to create transaction');
        } finally {
            setLoading(false);
        }
    };

    const handleTotalChange = (value) => {
        if (paymentMethod !== 'DEBT') {
            form.setFieldsValue({ paidAmount: value });
        }
    };

    return (
        <>
            <Modal
                title="New Transaction"
                open={visible}
                onCancel={onCancel}
                width={800}
                footer={null}
                destroyOnHidden
                maskClosable={false}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    initialValues={{
                        transactionType: 'SALE',
                        paymentMethod: 'CASH',
                        transactionDate: dayjs(),
                        paidAmount: 0,
                        branchId: currentBranch?.id
                    }}
                    onValuesChange={(changedValues) => {
                        if (changedValues.paymentMethod) setPaymentMethod(changedValues.paymentMethod);
                    }}
                >
                    <Form.Item name="branchId" label="Branch" rules={[{ required: true }]}>
                        <Select placeholder="Select Branch" disabled={!currentBranch && (!user?.branches || user.branches.length === 0)}>
                            {user?.branches?.map(b => (
                                <Option key={b.id} value={b.id}>{b.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="transactionType" label="Transaction Type">
                                <Select size="large">
                                    <Option value="SALE">Sale (Money In)</Option>
                                    <Option value="EXPENSE">Expense (Money Out)</Option>
                                    <Option value="DEBT_COLLECTION">Debt Collection (Thu nợ)</Option>
                                    <Option value="DEBT_REPAYMENT">Debt Repayment (Trả nợ)</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="transactionDate" label="Date">
                                <DatePicker size="large" className="w-full" showTime />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Divider />

                    <Form.Item
                        name="totalAmount"
                        label={<span className="text-lg font-semibold">Total Amount</span>}
                        rules={[{ required: true, message: 'Required' }]}
                    >
                        <MoneyInput size="large" onChange={handleTotalChange} autoFocus />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="paymentMethod" label="Payment Method">
                                <Select size="large">
                                    <Option value="CASH">Cash</Option>
                                    <Option value="BANK">Bank Transfer</Option>
                                    <Option value="DEBT">Ghi Nợ (Unpaid)</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="paidAmount"
                                label="Paid Amount"
                                rules={[{ required: true, message: 'Required' }]}
                                hidden={paymentMethod === 'DEBT'}
                            >
                                <MoneyInput size="large" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Divider />

                    <Form.Item label="Partner (Customer/Supplier)" required>
                        <div className="flex gap-2">
                            <Form.Item name="partnerId" noStyle>
                                <Select size="large" showSearch placeholder="Select Partner" optionFilterProp="children" allowClear className="flex-1">
                                    {partners.map(p => (
                                        <Option key={p.id} value={p.id}>{p.name} - {p.phone}</Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            <Button icon={<PlusOutlined />} size="large" onClick={() => setIsPartnerModalOpen(true)} />
                        </div>
                    </Form.Item>

                    <Form.Item name="notes" label="Notes">
                        <TextArea rows={3} placeholder="Enter details..." />
                    </Form.Item>

                    <div className="flex justify-end gap-2 mt-4">
                        <Button onClick={onCancel} size="large">Cancel</Button>
                        <Button type="primary" htmlType="submit" size="large" icon={<SaveOutlined />} loading={loading}>
                            Save Transaction
                        </Button>
                    </div>
                </Form>
            </Modal>

            <PartnerCreateModal
                visible={isPartnerModalOpen}
                onCancel={() => setIsPartnerModalOpen(false)}
                onSuccess={handlePartnerSuccess}
            />
        </>
    );
};

export default TransactionCreate;
