import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// Component Imports
import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/forgotpassword"; 
import DashboardPage from "../pages/DashboardPage";
import TransactionsPage from "../pages/TransactionsPage";
import TransactionHistoryPage from "../pages/TransactionHistoryPage"; 
import AnalyticsPage from "../pages/AnalyticsPage";
import SettingsPage from "../pages/SettingsPage";
import HelpCenterPage from "../pages/HelpCenterPage"; // Imported your dedicated knowledge manual asset configuration

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Marketing & Authentication Channels */}
        <Route
          path="/"
          element={<LandingPage />}
        />
        <Route
          path="/login"
          element={<Login />}
        />
        <Route
          path="/register"
          element={<Register />}
        />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />} 
        />

        {/* Protected Core Application Control Desks */}
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />
        <Route
          path="/transactions"
          element={<TransactionsPage />}
        />
        <Route
          path="/transaction-history"
          element={<TransactionHistoryPage />} 
        />
        <Route
          path="/analytics"
          element={<AnalyticsPage />}
        />
        <Route
          path="/settings"
          element={<SettingsPage />}
        />
        <Route
          path="/help"
          element={<HelpCenterPage />} // New interactive user guide router channel destination mapping
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;