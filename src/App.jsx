import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import './styles/Dashboard.css';

import Dashboard from './pages/Dashboard';
import MyPets from './pages/MyPets';
import Appointments from './pages/Appointments';
import Prescriptions from './pages/Prescriptions';
import MedicalHistory from './pages/MedicalHistory';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        <Sidebar />

        <div className="main-section">
          <Navbar />

          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/pets" element={<MyPets />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/medical-history" element={<MedicalHistory />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;