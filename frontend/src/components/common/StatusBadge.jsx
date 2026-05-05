import React from 'react';
import { Tag } from 'antd';

const STATUS_COLORS = {
    // Transaction Status
    PENDING: 'orange',
    COMPLETED: 'green',
    FAILED: 'red',
    CANCELLED: 'default',

    // Debt Status
    UNPAID: 'red',
    PARTIAL: 'gold',
    PAID: 'green',

    // Generic
    ACTIVE: 'green',
    INACTIVE: 'default',
};

const StatusBadge = ({ status }) => {
    const color = STATUS_COLORS[status] || 'default';
    return (
        <Tag color={color}>
            {status?.toUpperCase()}
        </Tag>
    );
};

export default StatusBadge;
