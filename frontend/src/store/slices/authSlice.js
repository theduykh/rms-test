import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '@/api/axiosClient';

// Async thunk for login
export const login = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await axiosClient.post('/auth/login', credentials);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Login failed');
        }
    }
);

const initialState = {
    user: null, // User info
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    currentBranch: JSON.parse(localStorage.getItem('currentBranch')) || null, // Current active branch context
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.currentBranch = null;
            localStorage.removeItem('token');
            localStorage.removeItem('currentBranch');
        },
        setUser: (state, action) => {
            state.user = action.payload;
        },
        setCurrentBranch: (state, action) => {
            state.currentBranch = action.payload;
            if (action.payload) {
                localStorage.setItem('currentBranch', JSON.stringify(action.payload));
            } else {
                localStorage.removeItem('currentBranch');
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.token = action.payload.token;
                // action.payload.user doesn't have full branch list initially in Login Response
                // We might need to fetch profile separately or ensure login returns it.
                // For now, assume login might return simpler user, but we'll fetch full profile later.
                state.user = {
                    id: action.payload.id,
                    username: action.payload.username,
                    fullName: action.payload.fullName,
                    roles: action.payload.roles,
                    branches: action.payload.branches // Now available directly from login
                };
                localStorage.setItem('token', action.payload.token);

                // Auto-select first branch if none selected and branches exist
                if (!state.currentBranch && action.payload.branches && action.payload.branches.length > 0) {
                    state.currentBranch = action.payload.branches[0];
                    localStorage.setItem('currentBranch', JSON.stringify(action.payload.branches[0]));
                }
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { logout, setUser, setCurrentBranch } = authSlice.actions;
export default authSlice.reducer;
