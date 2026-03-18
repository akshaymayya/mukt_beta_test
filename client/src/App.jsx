import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddLoan from './pages/AddLoan';
import DashboardLayout from './components/layout/DashboardLayout';
import UnderConstruction from './components/common/UnderConstruction';
import DebtMap from './pages/DebtMap';
import PayoffPlanner from './pages/PayoffPlanner';

import './index.css';

const ProtectedRoute = ({ children }) => {
  const token = useAuthStore((state) => state.token);
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const PublicOnlyRoute = ({ children }) => {
  const token = useAuthStore((state) => state.token);
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          } />
          
          <Route path="/register" element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          } />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/add-loan" element={
            <ProtectedRoute>
              <DashboardLayout>
                <AddLoan />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/debt-map" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DebtMap />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/payoff-planner" element={
            <ProtectedRoute>
              <DashboardLayout>
                <PayoffPlanner />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/payments" element={
            <ProtectedRoute>
              <DashboardLayout>
                <UnderConstruction title="Payment Tracking History" />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/settings" element={
            <ProtectedRoute>
              <DashboardLayout>
                <UnderConstruction title="Account Settings" />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
