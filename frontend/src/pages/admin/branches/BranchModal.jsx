import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, message, Button } from 'antd';
import branchApi from '@/api/branchApi';

const BranchModal = ({ visible, onClose, initialValues }) => {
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
                await branchApi.update(initialValues.id, values);
                message.success('Branch updated successfully');
            } else {
                await branchApi.create(values);
                message.success('Branch created successfully');
            }
            onClose(true); // Close and refresh
        } catch (error) {
            message.error('Operation failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title={initialValues ? 'Edit Branch' : 'Add Branch'}
            open={visible}
            onCancel={() => onClose(false)}
            footer={null}
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                    name="name"
                    label="Branch Name"
                    rules={[{ required: true, message: 'Please enter branch name' }]}
                >
                    <Input placeholder="e.g., Downtown Branch" />
                </Form.Item>
                <Form.Item
                    name="address"
                    label="Address"
                    rules={[{ required: true, message: 'Please enter address' }]}
                >
                    <Input placeholder="e.g., 123 Main St" />
                </Form.Item>
                <Form.Item className="flex justify-end gap-2">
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

import { Space } from 'antd';

export default BranchModal;
