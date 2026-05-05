import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Spin, Table } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import reportApi from '@/api/reportApi';
import ReportFilters from '@/features/reports/ReportFilters';
import { formatCurrency } from '@/utils/currency';

const BankTransferReport = () => {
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
            const response = await reportApi.getBankTransfer(params);
            setData(response);
        } catch (error) {
            console.error("Failed to fetch bank transfer report", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Bank Transfer Report</h2>
            <ReportFilters onFilter={fetchReport} />

            {loading ? (
                <Spin size="large" className="block mx-auto mt-10" />
            ) : data ? (
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Card shadow-sm>
                            <Statistic
                                title="Total Bank In"
                                value={data.totalIn}
                                formatter={formatCurrency}
                                prefix={<ArrowUpOutlined />}
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card shadow-sm>
                            <Statistic
                                title="Total Bank Out"
                                value={data.totalOut}
                                formatter={formatCurrency}
                                prefix={<ArrowDownOutlined />}
                                valueStyle={{ color: '#cf1322' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card shadow-sm>
                            <Statistic
                                title="Net Bank Flow"
                                value={data.net}
                                formatter={formatCurrency}
                            />
                        </Card>
                    </Col>
                </Row>
            ) : null}
        </div>
    );
};

export default BankTransferReport;
