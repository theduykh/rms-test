import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Card, Typography, Modal, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import userApi from '@/api/userApi';
import UserModal from './UserModal'; // We will create this next

const { Title } = Typography;

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await userApi.getAll();
            setUsers(data);
        } catch (error) {
            message.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAdd = () => {
        setEditingUser(null);
        setIsModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingUser(record);
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this user?',
            content: 'This action cannot be undone.',
            onOk: async () => {
                try {
                    await userApi.delete(id);
                    message.success('User deleted successfully');
                    fetchUsers();
                } catch (error) {
                    message.error('Failed to delete user');
                }
            },
        });
    };

    const handleModalClose = (refresh) => {
        setIsModalVisible(false);
        setEditingUser(null);
        if (refresh) fetchUsers();
    };

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Username',
            dataIndex: 'username',
            key: 'username',
        },
        {
            title: 'Full Name',
            dataIndex: 'fullName',
            key: 'fullName',
        },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
            render: (role) => {
                let color = 'geekblue';
                if (role === 'ADMIN_OWNER') color = 'volcano';
                if (role === 'ACCOUNTANT') color = 'green';
                return <Tag color={color}>{role}</Tag>;
            },
        },
        {
            title: 'Branch',
            dataIndex: ['branch', 'name'],
            key: 'branch',
            render: (text) => text || <span className="text-gray-400">All</span>,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} />
                    <Button icon={<DeleteOutlined />} danger onClick={() => handleDelete(record.id)} />
                </Space>
            ),
        },
    ];

    return (
        <Card>
            <div className="flex justify-between items-center mb-4">
                <Title level={4}>User Management</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                    Add User
                </Button>
            </div>
            <Table
                columns={columns}
                dataSource={users}
                rowKey="id"
                loading={loading}
            />
            {/* Only render modal if we have component loaded, we'll implement it next */}
            <UserModal
                visible={isModalVisible}
                onClose={handleModalClose}
                initialValues={editingUser}
            />
        </Card>
    );
};

export default UserList;
