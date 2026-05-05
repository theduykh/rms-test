import React, { useState } from 'react';
import { Card, Table, Spin, Statistic, Row, Col } from 'antd';
import { useSelector } from 'react-redux';
import reportApi from '@/api/reportApi';
import ReportFilters from '@/features/reports/ReportFilters';
import { formatCurrency } from '@/utils/currency';
import dayjs from 'dayjs';

const ShiftDiscrepancyReport = () => {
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
            const response = await reportApi.getShiftDiscrepancy(params);
            setData(response);
        } catch (error) {
            console.error("Failed to fetch shift discrepancy report", error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { title: 'Staff', dataIndex: 'staffName', key: 'staffName' },
        { title: 'End Time', dataIndex: 'endTime', key: 'endTime', render: (val) => dayjs(val).format('DD/MM/YYYY HH:mm') },
        {
            title: 'Difference', dataIndex: 'difference', key: 'difference', render: (val) => (
                <span style={{ color: val < 0 ? '#cf1322' : val > 0 ? '#3f8600' : 'inherit' }}>
                    {formatCurrency(val)}
                </span>
            )
        },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Shift Discrepancy Report</h2>
            <ReportFilters onFilter={fetchReport} />

            {loading ? (
                <Spin size="large" className="block mx-auto mt-10" />
            ) : data ? (
                <>
                    <Card className="mb-6">
                        <Statistic
                            title="Total Discrepancy"
                            value={data.totalDifference}
                            formatter={formatCurrency}
                            valueStyle={{ color: data.totalDifference < 0 ? '#cf1322' : '#3f8600' }}
                        />
                    </Card>
                    <Card shadow-sm title="Detailed Log">
                        <Table
                            dataSource={data.items}
                            columns={columns}
                            rowKey="shiftId"
                        />
                    </Card>
                </>
            ) : null}
        </div>
    );
};

export default ShiftDiscrepancyReport;
