import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Spin } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import reportApi from '@/api/reportApi';
import ReportFilters from '@/features/reports/ReportFilters';
import { formatCurrency } from '@/utils/currency';

const DebtReport = () => {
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
            const response = await reportApi.getDebt(params);
            setData(response);
        } catch (error) {
            console.error("Failed to fetch debt report", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Debt Flow Report</h2>
            <ReportFilters onFilter={fetchReport} />

            {loading ? (
                <Spin size="large" className="block mx-auto mt-10" />
            ) : data ? (
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Card shadow-sm>
                            <Statistic
                                title="New Debt Incurred"
                                value={data.debtIn}
                                formatter={formatCurrency}
                                prefix={<ArrowUpOutlined />}
                                valueStyle={{ color: '#cf1322' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card shadow-sm>
                            <Statistic
                                title="Debt Collected/Repaid"
                                value={data.debtOut}
                                formatter={formatCurrency}
                                prefix={<ArrowDownOutlined />}
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card shadow-sm>
                            <Statistic
                                title="Net Debt Change"
                                value={data.net}
                                formatter={formatCurrency}
                                valueStyle={{ color: data.net >= 0 ? '#cf1322' : '#3f8600' }}
                            />
                        </Card>
                    </Col>
                </Row>
            ) : null}
        </div>
    );
};

export default DebtReport;
