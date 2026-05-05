import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Spin, Table } from 'antd';
import { useSelector } from 'react-redux';
import reportApi from '@/api/reportApi';
import ReportFilters from '@/features/reports/ReportFilters';
import { formatCurrency } from '@/utils/currency';

const BalanceReport = () => {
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
            const response = await reportApi.getBalance(params);
            setData(response);
        } catch (error) {
            console.error("Failed to fetch balance report", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Balance Report</h2>
            <ReportFilters onFilter={fetchReport} />

            {loading ? (
                <Spin size="large" className="block mx-auto mt-10" />
            ) : data ? (
                <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={6}>
                        <Card shadow-sm>
                            <Statistic
                                title="Cash on Hand"
                                value={data.cashAmount}
                                formatter={formatCurrency}
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Card shadow-sm>
                            <Statistic
                                title="Bank Balance"
                                value={data.bankAmount}
                                formatter={formatCurrency}
                                valueStyle={{ color: '#1890ff' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Card shadow-sm>
                            <Statistic
                                title="Total Debt"
                                value={data.debtAmount}
                                formatter={formatCurrency}
                                valueStyle={{ color: '#cf1322' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Card shadow-sm>
                            <Statistic
                                title="Total Assets"
                                value={data.total}
                                formatter={formatCurrency}
                            />
                        </Card>
                    </Col>
                </Row>
            ) : null}
        </div>
    );
};

export default BalanceReport;
