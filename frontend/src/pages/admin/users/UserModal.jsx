import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, message, Select, Button, Space } from 'antd';
import userApi from '@/api/userApi';
import branchApi from '@/api/branchApi';

const { Option } = Select;

const UserModal = ({ visible, onClose, initialValues }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [branches, setBranches] = useState([]);

    useEffect(() => {
        const loadBranches = async () => {
            try {
                const data = await branchApi.getAll();
                setBranches(data);
            } catch (error) {
                console.error("Failed to load branches");
            }
        };
        loadBranches();
    }, []);

    useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue({
                    ...initialValues,
                    branchIds: initialValues.branches?.map(b => b.id) || [],
                    password: '', // Reset password field for editing
                });
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            if (initialValues) {
                await userApi.update(initialValues.id, values);
                message.success('User updated successfully');
            } else {
                await userApi.create(values);
                message.success('User created successfully');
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
            title={initialValues ? 'Edit User' : 'Add User'}
            open={visible}
            onCancel={() => onClose(false)}
            footer={null}
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                {!initialValues && (
                    <Form.Item
                        name="username"
                        label="Username"
                        rules={[{ required: true, message: 'Please enter username' }]}
                    >
                        <Input placeholder="Username" />
                    </Form.Item>
                )}

                <Form.Item
                    name="password"
                    label={initialValues ? "New Password (Optional)" : "Password"}
                    rules={[{ required: !initialValues, message: 'Please enter password' }]}
                >
                    <Input.Password placeholder="Password" />
                </Form.Item>

                <Form.Item
                    name="fullName"
                    label="Full Name"
                    rules={[{ required: true, message: 'Please enter full name' }]}
                >
                    <Input placeholder="Full Name" />
                </Form.Item>

                <Form.Item
                    name="role"
                    label="Role"
                    rules={[{ required: true, message: 'Please select a role' }]}
                >
                    <Select placeholder="Select role">
                        <Option value="ADMIN_OWNER">Admin / Owner</Option>
                        <Option value="ACCOUNTANT">Accountant</Option>
                        <Option value="STAFF">Staff</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="branchIds"
                    label="Branches"
                    rules={[{ required: false, message: 'Please select at least one branch' }]}
                    help="Assign user to one or more branches. Admin/Owner has access to all."
                >
                    <Select placeholder="Select branches" mode="multiple" allowClear filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}>
                        {branches.map(b => (
                            <Option key={b.id} value={b.id}>{b.name}</Option>
                        ))}
                    </Select>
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

export default UserModal;
