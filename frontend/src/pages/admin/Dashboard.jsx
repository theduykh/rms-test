import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Spin, Alert } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, DollarOutlined } from '@ant-design/icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { useSelector } from 'react-redux';
import dashboardApi from '@/api/dashboardApi';
import { formatCurrency } from '@/utils/currency';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const { currentBranch } = useSelector((state) => state.auth);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const branchId = currentBranch?.id;
                const data = await dashboardApi.getStats(branchId);
                setStats(data);
            } catch (error) {
                console.error("Failed to load dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [currentBranch]);

    if (loading) return <Spin size="large" className="block mx-auto mt-20" />;
    if (!stats) return <Alert message="No data available" type="info" />;

    const StatCard = ({ title, data }) => (
        <Card title={title} bordered={false} className="shadow-sm">
            <Row gutter={16}>
                <Col span={8}>
                    <Statistic
                        title="Money In"
                        value={data.moneyIn}
                        precision={0}
                        valueStyle={{ color: '#3f8600' }}
                        prefix={<ArrowUpOutlined />}
                        formatter={formatCurrency}
                    />
                </Col>
                <Col span={8}>
                    <Statistic
                        title="Money Out"
                        value={data.moneyOut}
                        precision={0}
                        valueStyle={{ color: '#cf1322' }}
                        prefix={<ArrowDownOutlined />}
                        formatter={formatCurrency}
                    />
                </Col>
                <Col span={8}>
                    <Statistic
                        title="Balance"
                        value={data.balance}
                        precision={0}
                        prefix={<DollarOutlined />}
                        formatter={formatCurrency}
                    />
                </Col>
            </Row>
        </Card>
    );

    // Prepare chart data (Simple comparison for now)
    const chartData = [
        { name: 'Today', In: stats.today.moneyIn, Out: stats.today.moneyOut },
        { name: 'This Week', In: stats.thisWeek.moneyIn, Out: stats.thisWeek.moneyOut },
        { name: 'This Month', In: stats.thisMonth.moneyIn, Out: stats.thisMonth.moneyOut },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Dashboard: {currentBranch ? currentBranch.name : 'All Branches'}</h2>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={8}>
                    <StatCard title="Today" data={stats.today} />
                </Col>
                <Col xs={24} lg={8}>
                    <StatCard title="This Week" data={stats.thisWeek} />
                </Col>
                <Col xs={24} lg={8}>
                    <StatCard title="This Month" data={stats.thisMonth} />
                </Col>
            </Row>

            <Card title="Financial Overview" className="shadow-md">
                <div style={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                        <BarChart
                            data={chartData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: "compact", compactDisplay: "short" }).format(value)} />
                            <Tooltip formatter={(value) => formatCurrency(value)} />
                            <Legend />
                            <Bar dataKey="In" fill="#3f8600" name="Money In" />
                            <Bar dataKey="Out" fill="#cf1322" name="Money Out" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;
