import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, message, Select, Button, Space } from 'antd';
import partnerApi from '@/api/partnerApi';

const { Option } = Select;

const PartnerModal = ({ visible, onClose, initialValues }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue(initialValues);
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            if (initialValues) {
                await partnerApi.update(initialValues.id, values);
                message.success('Partner updated successfully');
            } else {
                await partnerApi.create(values);
                message.success('Partner created successfully');
            }
            onClose(true);
        } catch (error) {
            message.error(error.response?.data?.message || 'Operation failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title={initialValues ? 'Edit Partner' : 'Add Partner'}
            open={visible}
            onCancel={() => onClose(false)}
            footer={null}
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                    name="name"
                    label="Partner Name"
                    rules={[{ required: true, message: 'Please enter name' }]}
                >
                    <Input placeholder="E.g., Nguyen Van A" />
                </Form.Item>

                <Form.Item
                    name="type"
                    label="Type"
                    rules={[{ required: true, message: 'Please select type' }]}
                >
                    <Select placeholder="Select type">
                        <Option value="CUSTOMER">Customer (Khách hàng)</Option>
                        <Option value="SUPPLIER">Supplier (Nhà cung cấp)</Option>
                        <Option value="BOTH">Both (Khách hàng & NCC)</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="phone"
                    label="Phone Number"
                >
                    <Input placeholder="Optional" />
                </Form.Item>

                <Form.Item className="flex justify-end">
                    <Space>
                        <Button onClick={() => onClose(false)}>Cancel</Button>
                        <Button type="primary" htmlType="submit" loading={loading}>
                            {initialValues ? 'Update' : 'Create'}
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default PartnerModal;
