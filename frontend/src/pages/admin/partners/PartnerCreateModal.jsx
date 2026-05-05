import React, { useState } from 'react';
import { Modal, Form, Input, Button, message, Select } from 'antd';
import partnerApi from '@/api/partnerApi';

const PartnerCreateModal = ({ visible, onCancel, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            const newPartner = await partnerApi.create(values);
            message.success('Partner created successfully');
            form.resetFields();
            onSuccess(newPartner);
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to create partner');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title="Create New Partner"
            open={visible}
            onCancel={onCancel}
            footer={null}
            destroyOnHidden
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{ type: 'CUSTOMER' }}
            >
                <Form.Item
                    name="name"
                    label="Partner Name"
                    rules={[{ required: true, message: 'Please enter name' }]}
                >
                    <Input placeholder="Enter partner name" />
                </Form.Item>

                <div className="flex gap-4">
                    <Form.Item
                        name="type"
                        label="Partner Type"
                        rules={[{ required: true }]}
                        className="flex-1"
                    >
                        <Select>
                            <Select.Option value="CUSTOMER">Customer</Select.Option>
                            <Select.Option value="SUPPLIER">Supplier</Select.Option>
                            <Select.Option value="BOTH">Both</Select.Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="phone"
                        label="Phone Number"
                        rules={[{ required: true, message: 'Please enter phone' }]}
                        className="flex-1"
                    >
                        <Input placeholder="Enter phone number" />
                    </Form.Item>
                </div>

                <Form.Item name="address" label="Address">
                    <Input placeholder="Enter address (Optional)" />
                </Form.Item>

                <div className="flex justify-end gap-2 mt-4">
                    <Button onClick={onCancel}>Cancel</Button>
                    <Button type="primary" htmlType="submit" loading={loading}>
                        Create
                    </Button>
                </div>
            </Form>
        </Modal>
    );
};

export default PartnerCreateModal;
