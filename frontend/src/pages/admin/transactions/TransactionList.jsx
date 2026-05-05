import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Card, Typography, Tag, DatePicker, Select, Row, Col, Statistic } from 'antd';
import { PlusOutlined, FilterOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import transactionApi from '@/api/transactionApi';
import { formatCurrency } from '@/utils/currency';
import StatusBadge from '@/components/common/StatusBadge';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const TransactionList = () => {
    const navigate = useNavigate();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });

    const fetchTransactions = async () => {
        setLoading(true);
        try {
            // TODO: Implement proper filters
            const data = await transactionApi.getAll();
            setTransactions(data.content || []); // Handle Page response

            // Calculate dummy summary (Should come from backend)
            let income = 0;
            let expense = 0;
            (data.content || []).forEach(t => {
                if (t.transactionType === 'SALE' || t.transactionType === 'DEBT_COLLECTION') income += t.paidAmount;
                if (t.transactionType === 'EXPENSE' || t.transactionType === 'DEBT_REPAYMENT') expense += t.paidAmount;
            });
            setSummary({ income, expense, balance: income - expense });

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 80,
            render: (id) => <Text type="secondary">#{id}</Text>
        },
        {
            title: 'Date',
            dataIndex: 'transactionDate',
            key: 'transactionDate',
            render: (date) => (
                <div className="flex flex-col">
                    <span className="font-medium">{dayjs(date).format('DD/MM/YYYY')}</span>
                    <span className="text-xs text-gray-500">{dayjs(date).format('HH:mm')}</span>
                </div>
            )
        },
        {
            title: 'Type',
            dataIndex: 'transactionType',
            key: 'transactionType',
            render: (type) => {
                let color = 'default';
                let icon = null;
                if (type === 'SALE') { color = 'green'; icon = <ArrowUpOutlined />; }
                if (type === 'EXPENSE') { color = 'red'; icon = <ArrowDownOutlined />; }
                if (type === 'DEBT_COLLECTION') { color = 'cyan'; icon = <ArrowUpOutlined />; }
                if (type === 'DEBT_REPAYMENT') { color = 'orange'; icon = <ArrowDownOutlined />; }

                return <Tag color={color} icon={icon}>{type}</Tag>;
            }
        },
        {
            title: 'Partner',
            dataIndex: ['partner', 'name'],
            key: 'partner',
            render: (text) => text || '-'
        },
        {
            title: 'User',
            dataIndex: ['user', 'username'],
            key: 'user',
        },
        {
            title: 'Total',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            align: 'right',
            render: (val) => <span className="text-gray-500">{formatCurrency(val)}</span>
        },
        {
            title: 'Paid',
            dataIndex: 'paidAmount',
            key: 'paidAmount',
            align: 'right',
            render: (val, record) => {
                const isDebt = val < record.totalAmount;
                return (
                    <div className="flex flex-col items-end">
                        <span className="font-bold">{formatCurrency(val)}</span>
                        {isDebt && <span className="text-xs text-red-500">Debt: {formatCurrency(record.totalAmount - val)}</span>}
                    </div>
                );
            }
        },
        {
            title: 'Payment',
            dataIndex: 'paymentMethod',
            key: 'paymentMethod',
            render: (val) => <Tag>{val}</Tag>
        },
    ];

    return (
        <div className="space-y-4">
            {/* Summary Cards */}
            <Row gutter={16}>
                <Col span={8}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="Money In"
                            value={summary.income}
                            precision={0}
                            valueStyle={{ color: '#3f8600' }}
                            prefix={<ArrowUpOutlined />}
                            suffix="₫"
                            formatter={(val) => formatCurrency(val).replace('₫', '')}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="Money Out"
                            value={summary.expense}
                            precision={0}
                            valueStyle={{ color: '#cf1322' }}
                            prefix={<ArrowDownOutlined />}
                            suffix="₫"
                            formatter={(val) => formatCurrency(val).replace('₫', '')}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="Balance"
                            value={summary.balance}
                            precision={0}
                            valueStyle={{ color: summary.balance >= 0 ? '#3f8600' : '#cf1322' }}
                            suffix="₫"
                            formatter={(val) => formatCurrency(val).replace('₫', '')}
                        />
                    </Card>
                </Col>
            </Row>

            <Card className="shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <Title level={4} style={{ margin: 0 }}>Transactions</Title>
                    <Space>
                        <RangePicker />
                        <Select defaultValue="ALL" style={{ width: 120 }}>
                            <Option value="ALL">All Types</Option>
                            <Option value="SALE">Sale</Option>
                            <Option value="EXPENSE">Expense</Option>
                        </Select>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/admin/transactions/create')}>
                            New Transaction
                        </Button>
                    </Space>
                </div>

                <Table
                    columns={columns}
                    dataSource={transactions}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>
        </div>
    );
};

export default TransactionList;
