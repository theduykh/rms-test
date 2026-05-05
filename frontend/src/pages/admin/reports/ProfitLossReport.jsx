import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Spin, Divider } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import reportApi from '@/api/reportApi';
import ReportFilters from '@/features/reports/ReportFilters';
import { formatCurrency } from '@/utils/currency';

const ProfitLossReport = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const { currentBranch } = useSelector((state) => state.auth);

    const fetchReport = async (dates) => {
        if (!dates) return;
        setLoading(true);
        try {
            const params = {
                branchId: currentBranch?.id,
                startDate: dates[0],
                endDate: dates[1],
            };
            const response = await reportApi.getPnl(params);
            setData(response);
        } catch (error) {
            console.error("Failed to fetch PNL report", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Profit & Loss (P&L) Report</h2>
            <ReportFilters onFilter={fetchReport} />

            {loading ? (
                <Spin size="large" className="block mx-auto mt-10" />
            ) : data ? (
                <Card className="shadow-md">
                    <Row gutter={24}>
                        <Col span={24}>
                            <Statistic
                                title="Net Profit"
                                value={data.netProfit}
                                formatter={formatCurrency}
                                valueStyle={{ color: data.netProfit >= 0 ? '#3f8600' : '#cf1322', fontSize: '2.5rem' }}
                                prefix={data.netProfit >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                            />
                            <Divider />
                        </Col>
                        <Col xs={24} md={8}>
                            <Statistic
                                title="Total Revenue"
                                value={data.revenue}
                                formatter={formatCurrency}
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Col>
                        <Col xs={24} md={8}>
                            <Statistic
                                title="COGS (Cost of Goods Sold)"
                                value={data.cogs}
                                formatter={formatCurrency}
                                valueStyle={{ color: '#faad14' }}
                            />
                        </Col>
                        <Col xs={24} md={8}>
                            <Statistic
                                title="Operating Expenses (OPEX)"
                                value={data.opex}
                                formatter={formatCurrency}
                                valueStyle={{ color: '#cf1322' }}
                            />
                        </Col>
                    </Row>
                </Card>
            ) : null}
        </div>
    );
};

export default ProfitLossReport;
