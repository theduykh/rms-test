import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Card, Typography, Modal, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import branchApi from '@/api/branchApi';
import BranchModal from './BranchModal';

const { Title } = Typography;

const BranchList = () => {
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingBranch, setEditingBranch] = useState(null);

    const fetchBranches = async () => {
        setLoading(true);
        try {
            const data = await branchApi.getAll();
            setBranches(data);
        } catch (error) {
            message.error('Failed to fetch branches');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBranches();
    }, []);

    const handleAdd = () => {
        setEditingBranch(null);
        setIsModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingBranch(record);
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this branch?',
            onOk: async () => {
                try {
                    await branchApi.delete(id);
                    message.success('Branch deleted successfully');
                    fetchBranches();
                } catch (error) {
                    message.error('Failed to delete branch');
                }
            },
        });
    };

    const handleModalClose = (refresh) => {
        setIsModalVisible(false);
        setEditingBranch(null);
        if (refresh) fetchBranches();
    };

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Address',
            dataIndex: 'address',
            key: 'address',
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
                <Title level={4}>Branch Management</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                    Add Branch
                </Button>
            </div>
            <Table
                columns={columns}
                dataSource={branches}
                rowKey="id"
                loading={loading}
            />
            <BranchModal
                visible={isModalVisible}
                onClose={handleModalClose}
                initialValues={editingBranch}
            />
        </Card>
    );
};

export default BranchList;
