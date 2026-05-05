import React from 'react';
import { InputNumber } from 'antd';

const MoneyInput = ({ value, onChange, placeholder = 'Amount', ...props }) => {
    return (
        <InputNumber
            className="w-full"
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value?.replace(/\$\s?|(,*)/g, '')}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            addonAfter="₫"
            min={0}
            {...props}
        />
    );
};

export default MoneyInput;
