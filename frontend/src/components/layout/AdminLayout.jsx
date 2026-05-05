import React, { useEffect } from 'react';
import { Layout, Menu, Button, Select, message, Divider } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    DashboardOutlined,
    UserOutlined,
    LogoutOutlined,
    BankOutlined,
    TransactionOutlined,
    TeamOutlined,
    BarChartOutlined,
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { logout, setUser, setCurrentBranch } from '@/store/slices/authSlice';
import userApi from '@/api/userApi';
import branchApi from '@/api/branchApi';
import { jwtDecode } from "jwt-decode";
import axiosClient from '@/api/axiosClient';
import TransactionCreate from '@/pages/admin/transactions/TransactionCreate';
import { PlusOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Option } = Select;

const AdminLayout = () => {
    const [collapsed, setCollapsed] = React.useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const { user, currentBranch } = useSelector((state) => state.auth);

    const [branches, setBranches] = React.useState([]);
    const [isTransactionModalOpen, setIsTransactionModalOpen] = React.useState(false);

    useEffect(() => {
        const loadData = async () => {
            // Force refresh logic:
            // 1. Fetch User Profile (Always) to ensure latest data (e.g. roles, name)
            // 2. Fetch User Branches (Always) to ensure latest assignments

            try {
                // Parallel fetch for speed
                const [userData, branchData] = await Promise.all([
                    userApi.getMe(),
                    branchApi.getMyBranches()
                ]);

                // Update User
                dispatch(setUser(userData));

                // Update Branches
                setBranches(branchData);

                // Initialize Current Branch if needed or validate existing
                const storedBranch = JSON.parse(localStorage.getItem('currentBranch'));
                if (branchData.length > 0) {
                    if (storedBranch && branchData.find(b => b.id === storedBranch.id)) {
                        // Current branch is valid
                        if (!currentBranch || currentBranch.id !== storedBranch.id) {
                            dispatch(setCurrentBranch(storedBranch));
                        }
                    } else {
                        // Current branch invalid or missing, Default to first
                        dispatch(setCurrentBranch(branchData[0]));
                    }
                } else {
                    // No branches assigned
                    dispatch(setCurrentBranch(null));
                }

            } catch (error) {
                console.error("Failed to load initial data", error);
                // If 401, axiosClient handles it (redirect login). 
                // But if API fails for other reasons, we might want to show error or logout.
            }
        };

        const token = localStorage.getItem('token');
        if (token) {
            loadData();
        } else {
            navigate('/login');
        }
    }, [dispatch, navigate]); // Run once on mount (when token exists)

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const handleBranchChange = (branchId) => {
        const branch = branches.find(b => b.id === branchId);
        if (branch) {
            // Update localStorage directly to persist choice for next load
            localStorage.setItem('currentBranch', JSON.stringify(branch));
            message.info(`Switching to ${branch.name}...`);
            // Reload immediately to apply context
            window.location.reload();
        }
    };

    const menuItems = [
        {
            key: '/admin/dashboard',
            icon: <DashboardOutlined />,
            label: 'Dashboard',
            onClick: () => navigate('/admin/dashboard'),
        },
        {
            key: '/admin/branches',
            icon: <BankOutlined />,
            label: 'Branches',
            onClick: () => navigate('/admin/branches'),
        },
        {
            key: '/admin/users',
            icon: <UserOutlined />,
            label: 'Users',
            onClick: () => navigate('/admin/users'),
        },
        {
            key: '/admin/partners',
            icon: <TeamOutlined />,
            label: 'Partners',
            onClick: () => navigate('/admin/partners'),
        },
        {
            key: '/admin/transactions',
            icon: <TransactionOutlined />,
            label: 'Transactions',
            onClick: () => navigate('/admin/transactions'),
        },
        {
            key: '/admin/debts',
            icon: <BankOutlined />,
            label: 'Debt Management',
            onClick: () => navigate('/admin/debts'),
        },
        {
            key: '/admin/reports',
            icon: <BarChartOutlined />,
            label: 'Reports',
            children: [
                {
                    key: '/admin/reports/balance',
                    label: 'Balance Report',
                    onClick: () => navigate('/admin/reports/balance'),
                },
                {
                    key: '/admin/reports/pnl',
                    label: 'Profit & Loss',
                    onClick: () => navigate('/admin/reports/pnl'),
                },
                {
                    key: '/admin/reports/bank',
                    label: 'Bank Transfers',
                    onClick: () => navigate('/admin/reports/bank'),
                },
                {
                    key: '/admin/reports/debt-flow',
                    label: 'Debt Flow',
                    onClick: () => navigate('/admin/reports/debt-flow'),
                },
                {
                    key: '/admin/reports/debt-aging',
                    label: 'Debt Aging',
                    onClick: () => navigate('/admin/reports/debt-aging'),
                },
                {
                    key: '/admin/reports/discrepancy',
                    label: 'Shift Discrepancies',
                    onClick: () => navigate('/admin/reports/discrepancy'),
                },
            ]
        },
    ];

    return (
        <Layout className="h-screen overflow-hidden">
            <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
                <div className="h-16 m-4 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-xl truncate">
                    RMS
                </div>
                <Menu theme="dark" defaultSelectedKeys={[location.pathname]} mode="inline" items={menuItems} />
            </Sider>
            <Layout className="flex flex-col h-full overflow-hidden">
                <Header className="bg-[#001529] p-0 flex justify-between items-center px-6 shadow-md z-10 shrink-0 border-b border-white/10">
                    <div className="flex items-center gap-4">
                        <div className="text-lg text-white font-semibold flex items-center gap-2">
                            {menuItems.find(item => item.key === location.pathname)?.icon}
                            {menuItems.find(item => item.key === location.pathname)?.label || 'Admin'}
                        </div>

                        <Divider orientation="vertical" className="bg-white/20 h-8 mx-2" />

                        {/* Branch Switcher */}
                        {branches.length > 0 && (
                            <div className="flex items-center gap-2">
                                <BankOutlined style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px' }} />
                                <Select
                                    value={currentBranch?.id}
                                    variant="filled"
                                    classNames={{ popup: { root: 'premium-select-popup' } }}
                                    className="w-48 rounded-md transition-all branch-select"
                                    onChange={handleBranchChange}
                                    placeholder="Select Branch"
                                    style={{ color: 'white' }}
                                    suffixIcon={<span style={{ color: 'rgba(255,255,255,0.6)' }}>▾</span>}
                                >
                                    {branches.map(branch => (
                                        <Option key={branch.id} value={branch.id}>{branch.name}</Option>
                                    ))}
                                </Select>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-6">
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            size="large"
                            className="bg-blue-600 hover:bg-blue-500 border-none shadow-lg shadow-blue-900/20"
                            onClick={() => setIsTransactionModalOpen(true)}
                        >
                            New Transaction
                        </Button>

                        <div className="flex items-center gap-3 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                                {user?.fullName?.charAt(0) || 'U'}
                            </div>
                            <span className="text-white font-medium">{user?.fullName}</span>
                        </div>

                        <Button
                            type="primary"
                            danger
                            icon={<LogoutOutlined />}
                            onClick={handleLogout}
                            className="shadow-lg shadow-red-900/20"
                        >
                            Logout
                        </Button>
                    </div>
                </Header>
                <Content className="flex-1 overflow-auto p-4 bg-gray-100">
                    <div className="p-6 bg-white rounded-lg shadow-sm min-h-full">
                        <Outlet />
                    </div>
                </Content>
            </Layout>

            <TransactionCreate
                visible={isTransactionModalOpen}
                onCancel={() => setIsTransactionModalOpen(false)}
                onSuccess={() => {
                    // Optionally refresh dashboard if we are on it, or just reload page
                    // For simplicity, reload to ensure stats update
                    window.location.reload();
                }}
            />
        </Layout>
    );
};

export default AdminLayout;
