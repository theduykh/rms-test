import React, { useEffect, useState } from 'react';
import { Modal, Table, Tag } from 'antd';
import transactionApi from '@/api/transactionApi'; // Need to add getHistoryByPartner to this API or use general search
import axiosClient from '@/api/axiosClient';

// Helper if getHistory not in api
const fetchHistory = (partnerId) => axiosClient.get(`/transactions?partnerId=${partnerId}&sort=transactionDate,desc`);

const DebtHistoryModal = ({ partner, visible, onCancel }) => {
    const [loading, setLoading] = useState(false);
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        if (visible && partner) {
            const loadHistory = async () => {
                setLoading(true);
                try {
                    // Using the generic search endpoint or a specific history one if we added it
                    // Just filtering by partnerId on standard list usually works if backend supports it
                    // Or we use the filtering endpoint
                    const response = await fetchHistory(partner.id);
                    // Check if response is page or list
                    const list = response.content || response;
                    setTransactions(list);
                } catch (error) {
                    console.error("Failed to load history", error);
                } finally {
                    setLoading(false);
                }
            };
            loadHistory();
        }
    }, [visible, partner]);

    const columns = [
        {
            title: 'Date',
            dataIndex: 'transactionDate',
            key: 'transactionDate',
            render: (date) => new Date(date).toLocaleString()
        },
        {
            title: 'Type',
            dataIndex: 'transactionType',
            key: 'transactionType',
            render: (type) => (
                <Tag color={type.includes('SALE') || type.includes('COLLECTION') ? 'green' : 'red'}>
                    {type}
                </Tag>
            )
        },
        {
            title: 'Amount',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            render: (val) => val.toLocaleString()
        },
        {
            title: 'Paid',
            dataIndex: 'paidAmount',
            key: 'paidAmount',
            render: (val) => val.toLocaleString()
        },
    ];

    return (
        <Modal
            title={`History: ${partner?.name}`}
            open={visible}
            onCancel={onCancel}
            footer={null}
            width={800}
        >
            <Table
                columns={columns}
                dataSource={transactions}
                rowKey="id"
                loading={loading}
                size="small"
            />
        </Modal>
    );
};

export default DebtHistoryModal;
