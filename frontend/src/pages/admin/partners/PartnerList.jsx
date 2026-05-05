import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Card, Typography, Modal, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import partnerApi from '@/api/partnerApi';
import PartnerModal from './PartnerModal';
import { formatCurrency } from '@/utils/currency';

const { Title } = Typography;

const PartnerList = () => {
    const [partners, setPartners] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingPartner, setEditingPartner] = useState(null);

    const fetchPartners = async () => {
        setLoading(true);
        try {
            const data = await partnerApi.getAll();
            setPartners(data);
        } catch (error) {
            message.error('Failed to fetch partners');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPartners();
    }, []);

    const handleAdd = () => {
        setEditingPartner(null);
        setIsModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingPartner(record);
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this partner?',
            content: 'This action cannot be undone.',
            onOk: async () => {
                try {
                    await partnerApi.delete(id);
                    message.success('Partner deleted successfully');
                    fetchPartners();
                } catch (error) {
                    message.error('Failed to delete partner');
                }
            },
        });
    };

    const handleModalClose = (refresh) => {
        setIsModalVisible(false);
        setEditingPartner(null);
        if (refresh) fetchPartners();
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => <span className="font-medium">{text}</span>
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            render: (type) => {
                let color = 'default';
                if (type === 'CUSTOMER') color = 'blue';
                if (type === 'SUPPLIER') color = 'purple';
                if (type === 'BOTH') color = 'cyan';
                return <Tag color={color}>{type}</Tag>;
            },
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Current Debt',
            dataIndex: 'currentDebt',
            key: 'currentDebt',
            render: (amount) => {
                const value = parseFloat(amount);
                let color = 'text-gray-900';
                if (value > 0) color = 'text-green-600'; // They owe us (Receivable)
                if (value < 0) color = 'text-red-500';   // We owe them (Payable)

                return <span className={`font-mono font-bold ${color}`}>{formatCurrency(value)}</span>
            }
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
                <Title level={4}>Partner Management</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                    Add Partner
                </Button>
            </div>
            <Table
                columns={columns}
                dataSource={partners}
                rowKey="id"
                loading={loading}
            />
            <PartnerModal
                visible={isModalVisible}
                onClose={handleModalClose}
                initialValues={editingPartner}
            />
        </Card>
    );
};

export default PartnerList;
