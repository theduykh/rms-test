import React, { useState, useEffect } from 'react';
import { Card, Table, Spin, Badge } from 'antd';
import { useSelector } from 'react-redux';
import reportApi from '@/api/reportApi';
import { formatCurrency } from '@/utils/currency';

const DebtAgingReport = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const { currentBranch } = useSelector((state) => state.auth);

    useEffect(() => {
        const fetchReport = async () => {
            setLoading(true);
            try {
                const response = await reportApi.getDebtAging({ branchId: currentBranch?.id });
                setData(response);
            } catch (error) {
                console.error("Failed to fetch debt aging report", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReport();
    }, [currentBranch]);

    const columns = [
        { title: 'Partner', dataKey: 'partnerName', key: 'partnerName', render: (text, record) => record.partnerName },
        { title: 'Total Debt', dataIndex: 'totalDebt', key: 'totalDebt', render: (val) => formatCurrency(val) },
        { title: '0-30 Days', dataIndex: 'range0to30', key: 'range0to30', render: (val) => formatCurrency(val) },
        { title: '31-60 Days', dataIndex: 'range31to60', key: 'range31to60', render: (val) => formatCurrency(val) },
        { title: '60+ Days', dataIndex: 'range60plus', key: 'range60plus', render: (val) => <span className="text-red-500 font-bold">{formatCurrency(val)}</span> },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Debt Aging Report</h2>
            {loading ? (
                <Spin size="large" className="block mx-auto mt-10" />
            ) : (
                <Card className="shadow-sm">
                    <Table
                        dataSource={data?.items || []}
                        columns={columns}
                        rowKey="partnerId"
                        pagination={false}
                    />
                </Card>
            )}
        </div>
    );
};

export default DebtAgingReport;
