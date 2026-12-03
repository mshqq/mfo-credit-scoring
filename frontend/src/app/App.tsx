import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import Layout from '../layouts/Layout';
import UIKitLayout from '../layouts/UIKitLayout';
import UIKitPage from '../pages/UIKitPage';
import ARMLayout from '../layouts/ARMLayout';
import LoansPage from '../pages/arm/LoansPage';
import LoanPage from '../pages/arm/LoanPage';
import ApplicationPage from '../pages/arm/ApplicationPage';
import SettingsPage from '../pages/arm/SettingsPage';
import ApplicationsPage from '../pages/arm/ApplicationsPage';
import ClientPage from '../pages/arm/ClientPage';
import ClientsPage from '../pages/arm/ClientsPage';
import DashboardPage from '../pages/arm/DashboardPage';
import PaymentsPage from '../pages/arm/PaymentsPage';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from '../pages/LoginPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="*" element={<h1>Страница не найдена.</h1>} />
        <Route path="/" element={<HomePage />} />
      </Route>
      <Route element={<LoginPage />} path="/login" />
      <Route element={<ProtectedRoute />}>
        <Route element={<ARMLayout />} path="/arm">
          <Route index element={<DashboardPage />} />

          <Route path="clients">
            <Route index element={<ClientsPage />} />
            <Route path=":id" element={<ClientPage />} />
          </Route>

          <Route path="applications">
            <Route index element={<ApplicationsPage />} />
            <Route path=":id" element={<ApplicationPage />} />
          </Route>

          <Route path="loans">
            <Route index element={<LoansPage />} />
            <Route path=":id" element={<LoanPage />} />
          </Route>

          <Route path="payments" element={<PaymentsPage />} />

          <Route path="settings" element={<SettingsPage />} />

          <Route path="*" element={<h1>Страница не найдена.</h1>} />
        </Route>
      </Route>
      <Route element={<UIKitLayout />}>
        <Route path="/ui-kit" element={<UIKitPage />} />
      </Route>
    </Routes>
  );
}

export default App;
