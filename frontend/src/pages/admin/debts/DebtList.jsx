import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Statistic, Row, Col, Tag, Space, Typography } from 'antd';
import { ReloadOutlined, HistoryOutlined, DollarOutlined } from '@ant-design/icons';
import partnerApi from '@/api/partnerApi';
import DebtHistoryModal from './DebtHistoryModal';
import DebtSettleModal from './DebtSettleModal';
import { formatCurrency } from '@/utils/format'; // Assuming we have utils

const { Title } = Typography;

const DebtList = () => {
    const [loading, setLoading] = useState(false);
    const [partners, setPartners] = useState([]);

    // Modal States
    const [historyPartner, setHistoryPartner] = useState(null);
    const [settlePartner, setSettlePartner] = useState(null);

    const fetchDebts = async () => {
        setLoading(true);
        try {
            const data = await partnerApi.getDebts();
            setPartners(data);
        } catch (error) {
            console.error("Failed to load debts", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDebts();
    }, []);

    // Calculate Totals
    const totalReceivable = partners
        .filter(p => p.currentDebt > 0)
        .reduce((sum, p) => sum + p.currentDebt, 0);

    const totalPayable = partners
        .filter(p => p.currentDebt < 0)
        .reduce((sum, p) => sum + Math.abs(p.currentDebt), 0);

    const columns = [
        {
            title: 'Partner',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <div>
                    <div className="font-semibold">{text}</div>
                    <div className="text-xs text-gray-500">{record.phone}</div>
                </div>
            )
        },
        {
            title: 'Current Debt',
            dataIndex: 'currentDebt',
            key: 'currentDebt',
            sorter: (a, b) => a.currentDebt - b.currentDebt,
            render: (amount) => {
                const isReceivable = amount > 0;
                const isPayable = amount < 0;
                const color = isReceivable ? 'green' : (isPayable ? 'red' : 'default');
                return (
                    <Tag color={color} className="text-base px-2 py-1">
                        {amount.toLocaleString()}
                        {isReceivable ? ' (Thu)' : (isPayable ? ' (Trả)' : '')}
                    </Tag>
                );
            }
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        icon={<HistoryOutlined />}
                        onClick={() => setHistoryPartner(record)}
                    >
                        History
                    </Button>
                    <Button
                        type="primary"
                        icon={<DollarOutlined />}
                        onClick={() => setSettlePartner(record)}
                    >
                        Settle
                    </Button>
                </Space>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <Row gutter={16}>
                <Col span={12}>
                    <Card>
                        <Statistic
                            title="Total Receivables (Must Collect)"
                            value={totalReceivable}
                            precision={0}
                            valueStyle={{ color: '#3f8600' }}
                            prefix={<DollarOutlined />}
                            suffix="VND"
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card>
                        <Statistic
                            title="Total Payables (Must Pay)"
                            value={totalPayable}
                            precision={0}
                            valueStyle={{ color: '#cf1322' }}
                            prefix={<DollarOutlined />}
                            suffix="VND"
                        />
                    </Card>
                </Col>
            </Row>

            <Card
                title={<Title level={4}>Debt Management</Title>}
                extra={<Button icon={<ReloadOutlined />} onClick={fetchDebts}>Refresh</Button>}
            >
                <Table
                    columns={columns}
                    dataSource={partners}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {historyPartner && (
                <DebtHistoryModal
                    partner={historyPartner}
                    visible={!!historyPartner}
                    onCancel={() => setHistoryPartner(null)}
                />
            )}

            {settlePartner && (
                <DebtSettleModal
                    partner={settlePartner}
                    visible={!!settlePartner}
                    onCancel={() => setSettlePartner(null)}
                    onSuccess={() => {
                        setSettlePartner(null);
                        fetchDebts();
                    }}
                />
            )}
        </div>
    );
};

export default DebtList;
