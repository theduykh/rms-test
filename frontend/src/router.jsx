import { createBrowserRouter } from 'react-router-dom';
import LoginPage from '@/pages/auth/LoginPage';
import AdminLayout from '@/components/layout/AdminLayout';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import BranchList from '@/pages/admin/branches/BranchList';
import UserList from '@/pages/admin/users/UserList';
import PartnerList from '@/pages/admin/partners/PartnerList';
import TransactionList from '@/pages/admin/transactions/TransactionList';
import DebtList from '@/pages/admin/debts/DebtList';
import Dashboard from '@/pages/admin/Dashboard';
import BalanceReport from '@/pages/admin/reports/BalanceReport';
import ProfitLossReport from '@/pages/admin/reports/ProfitLossReport';
import BankTransferReport from '@/pages/admin/reports/BankTransferReport';
import DebtReport from '@/pages/admin/reports/DebtReport';
import DebtAgingReport from '@/pages/admin/reports/DebtAgingReport';
import ShiftDiscrepancyReport from '@/pages/admin/reports/ShiftDiscrepancyReport';

// Placeholder for Dashboard removed

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/',
        element: <ProtectedRoute />,
        children: [
            {
                path: '/',
                element: <Navigate to="/admin/dashboard" replace />, // Default redirect
            },
            {
                path: 'admin',
                element: <AdminLayout />,
                children: [
                    {
                        path: 'dashboard',
                        element: <Dashboard />,
                    },
                    {
                        path: 'branches',
                        element: <BranchList />,
                    },
                    {
                        path: 'users',
                        element: <UserList />,
                    },
                    {
                        path: 'partners',
                        element: <PartnerList />,
                    },
                    {
                        path: 'transactions',
                        element: <TransactionList />,
                    },
                    {
                        path: 'transactions/:id',
                        element: <div>Transaction Detail (Coming Soon)</div>,
                    },
                    {
                        path: 'debts',
                        element: <DebtList />
                    },
                    {
                        path: 'reports/balance',
                        element: <BalanceReport />
                    },
                    {
                        path: 'reports/pnl',
                        element: <ProfitLossReport />
                    },
                    {
                        path: 'reports/bank',
                        element: <BankTransferReport />
                    },
                    {
                        path: 'reports/debt-flow',
                        element: <DebtReport />
                    },
                    {
                        path: 'reports/debt-aging',
                        element: <DebtAgingReport />
                    },
                    {
                        path: 'reports/discrepancy',
                        element: <ShiftDiscrepancyReport />
                    }
                ],
            },
        ],
    },
    {
        path: '*',
        element: <div>404 Not Found</div>
    }
]);

import { Navigate } from 'react-router-dom';

export default router;
