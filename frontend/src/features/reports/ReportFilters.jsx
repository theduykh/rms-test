import React, { useState } from 'react';
import { Card, DatePicker, Select, Space, Button } from 'antd';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

const { RangePicker } = DatePicker;
const { Option } = Select;

const ReportFilters = ({ onFilter, initialRange = 'today' }) => {
    const [dateRange, setDateRange] = useState(getInitialRange(initialRange));
    const [rangeType, setRangeType] = useState(initialRange);

    // Filter on mount
    React.useEffect(() => {
        const range = getInitialRange(initialRange);
        const utcRange = [range[0].utc().format(), range[1].utc().format()];
        onFilter(utcRange);
    }, []);

    function getInitialRange(type) {
        const now = dayjs();
        switch (type) {
            case 'today':
                return [now.startOf('day'), now.endOf('day')];
            case 'week':
                return [now.startOf('week'), now.endOf('day')];
            case 'month':
                return [now.startOf('month'), now.endOf('day')];
            default:
                return null;
        }
    }

    const handleRangeTypeChange = (value) => {
        setRangeType(value);
        if (value !== 'custom') {
            const range = getInitialRange(value);
            setDateRange(range);
            // Convert to UTC before sending to backend
            const utcRange = [range[0].utc().format(), range[1].utc().format()];
            onFilter(utcRange);
        }
    };

    const handleDateChange = (dates) => {
        setDateRange(dates);
        if (dates) {
            // Convert to UTC before sending to backend
            const utcRange = [dates[0].utc().format(), dates[1].utc().format()];
            onFilter(utcRange);
        }
    };

    const handleRefresh = () => {
        if (dateRange) {
            const utcRange = [dateRange[0].utc().format(), dateRange[1].utc().format()];
            onFilter(utcRange);
        }
    };

    return (
        <Card className="mb-6 shadow-sm">
            <Space wrap>
                <Select
                    value={rangeType}
                    onChange={handleRangeTypeChange}
                    style={{ width: 150 }}
                >
                    <Option value="today">Today</Option>
                    <Option value="week">This Week</Option>
                    <Option value="month">This Month</Option>
                    <Option value="custom">Custom Date</Option>
                </Select>

                {rangeType === 'custom' && (
                    <RangePicker
                        value={dateRange}
                        onChange={handleDateChange}
                        format="DD/MM/YYYY"
                    />
                )}

                <Button type="primary" onClick={handleRefresh}>
                    Refresh
                </Button>
            </Space>
        </Card>
    );
};

export default ReportFilters;
