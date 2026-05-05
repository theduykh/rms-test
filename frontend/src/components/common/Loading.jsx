import React from 'react';
import { Spin } from 'antd';

const Loading = ({ fullScreen = false, tip = "Loading..." }) => {
    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/50 z-50 flex items-center justify-center">
                <Spin size="large" tip={tip} />
            </div>
        );
    }
    return (
        <div className="flex justify-center items-center p-4">
            <Spin tip={tip} />
        </div>
    );
};

export default Loading;
