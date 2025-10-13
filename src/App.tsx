import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import UserDetail from './components/UserDetail';
import DeviceDetail from './components/DeviceDetail';
import RobotDetail from './components/RobotDetail';
import FarmDetail from './components/FarmDetail';
import Consultations from './pages/Consultations';
import ConsultationDetail from './components/ConsultationDetail';
import MaintenanceDetail from './components/MaintenanceDetail';
import RobotManagement from './pages/RobotManagement';
import FarmManagement from './pages/FarmManagement';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="users" element={<Users />} />
                    <Route path="users/:id" element={<UserDetail />} />
                    <Route path="devices/:deviceId" element={<DeviceDetail />} />
                    <Route path="robots/:robotId" element={<RobotDetail />} />
                    <Route path="farms/:farmId" element={<FarmDetail />} />
                    <Route path="consultations" element={<Consultations />} />
                    <Route path="consultations/:consultationId" element={<ConsultationDetail />} />
                    <Route path="maintenance/:maintenanceId" element={<MaintenanceDetail />} />
                    <Route path="robots" element={<RobotManagement />} />
                    <Route path="farms" element={<FarmManagement />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;