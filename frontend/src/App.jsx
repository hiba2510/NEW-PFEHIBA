import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import EtudiantesPage from './pages/EtudiantesPage';
import ChambresPage from './pages/ChambresPage';
import InscriptionPage from './pages/InscriptionPage';
import AccesPage from './pages/AccesPage';
import PaiementsPage from './pages/PaiementsPage';
import AffectationsPage from './pages/AffectationsPage';
import Layout from './components/Layout';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                
                <Route element={<Layout />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/etudiantes" element={<EtudiantesPage />} />
                    <Route path="/inscription" element={<InscriptionPage />} />
                    <Route path="/chambres" element={<ChambresPage />} />
                    <Route path="/paiements" element={<PaiementsPage />} />
                    <Route path="/affectations" element={<AffectationsPage />} />
                    <Route path="/acces" element={<AccesPage />} />
                    <Route path="/calendrier" element={<div>Calendrier (À venir)</div>} />
                </Route>

                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/agent" element={<div>Dashboard Agent (À venir)</div>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;
