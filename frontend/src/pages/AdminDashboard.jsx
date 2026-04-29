import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="d-flex flex-column" style={{ overflowY: 'auto', height: '100vh' }}>
            {/* Topbar */}
            <header className="topbar">
                <h5 className="mb-0 fw-bold text-ibn-blue text-uppercase" style={{ letterSpacing: '1px' }}>FOYER IBN JAZZAR</h5>
                <div className="d-flex align-items-center gap-4">
                    <div className="search-container">
                        <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                        <input type="text" className="search-input" placeholder="Rechercher..." />
                    </div>
                    <div className="position-relative" style={{ cursor: 'pointer' }}>
                        <i className="bi bi-bell fs-5 text-muted"></i>
                        <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                    </div>
                    <i className="bi bi-gear fs-5 text-muted" style={{ cursor: 'pointer' }}></i>
                    <div className="rounded-circle bg-dark overflow-hidden" style={{ width: '35px', height: '35px' }}>
                        <img src="https://ui-avatars.com/api/?name=F&background=random&color=fff" alt="Avatar" width="100%" height="100%" />
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <div className="p-5 position-relative flex-grow-1">
                <div className="mb-5">
                    <h1 className="fw-bold fs-2" style={{ color: '#1a202c' }}>Bienvenue, Mme. Fatma</h1>
                    <p className="text-muted fs-5">Centre de contrôle du Foyer Universitaire Ibn Jazzar</p>
                </div>

                <div className="row g-4 mb-4">
                    {/* Chambres */}
                    <div className="col-md-4">
                        <div className="card dashboard-card p-4">
                            <div className="icon-box"><i className="bi bi-door-closed fs-5"></i></div>
                            <h5 className="fw-bold">Chambres</h5>
                            <p className="text-muted fs-6 mb-4 flex-grow-1">Gérez l'inventaire, l'affectation des lits et les maintenances.</p>
                            <Link to="/chambres" className="text-decoration-none fw-bold d-flex align-items-center text-ibn-blue" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
                                VOIR LE PLAN <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>

                    {/* Étudiantes */}
                    <div className="col-md-4">
                        <div className="card dashboard-card p-4">
                            <div className="icon-box"><i className="bi bi-people fs-5"></i></div>
                            <h5 className="fw-bold">Étudiantes</h5>
                            <p className="text-muted fs-6 mb-4 flex-grow-1">Base de données des résidentes et contacts.</p>
                            <Link to="/etudiantes" className="text-decoration-none fw-bold d-flex align-items-center text-ibn-blue" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
                                540 RÉSIDENTES <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>

                    {/* Affectations */}
                    <div className="col-md-4">
                        <div className="card dashboard-card p-4">
                            <div className="icon-box"><i className="bi bi-card-checklist fs-5"></i></div>
                            <h5 className="fw-bold">Affectations</h5>
                            <p className="text-muted fs-6 mb-4 flex-grow-1">Gérez le placement des résidentes dans les chambres.</p>
                            <Link to="/affectations" className="text-decoration-none fw-bold d-flex align-items-center text-ibn-blue" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
                                GÉRER LES AFFECTATIONS <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>

                    {/* Paiements */}
                    <div className="col-md-6">
                        <div className="card dashboard-card p-4 position-relative">
                            <span className="badge bg-light text-ibn-blue position-absolute top-0 end-0 m-4 rounded-pill px-3 py-2" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>FLUX DU MOIS</span>
                            <div className="icon-box"><i className="bi bi-cash-stack fs-5"></i></div>
                            <h5 className="fw-bold">Paiements</h5>
                            <div className="d-flex justify-content-between align-items-end mb-4 flex-grow-1 mt-2">
                                <p className="text-muted fs-6 mb-0 w-50">Suivi des loyers et cautions universitaires.</p>
                                <div className="text-end">

                                </div>
                            </div>
                            <Link to="/paiements" className="text-decoration-none fw-bold d-flex align-items-center text-ibn-blue" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
                                HISTORIQUE DES TRANSACTIONS <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>

                    {/* Accès & Sécurité */}
                    <div className="col-md-6">
                        <div className="card dashboard-card p-4">
                            <div className="icon-box"><i className="bi bi-shield-lock fs-5"></i></div>
                            <h5 className="fw-bold">Accès & Sécurité</h5>
                            <p className="text-muted fs-6 mb-4 flex-grow-1">Journaux RFID en temps réel et alertes d'accès non autorisés.</p>
                            <Link to="/acces" className="text-decoration-none fw-bold d-flex align-items-center text-ibn-blue" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
                                JOURNAL DE BORD <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Floating Action Button */}
                <button className="btn btn-primary-ibn rounded-circle shadow-lg position-fixed" style={{ bottom: '40px', right: '40px', width: '60px', height: '60px', padding: '0', fontSize: '1.5rem' }}>
                    <i className="bi bi-plus"></i>
                </button>
            </div>
        </div>
    );
};

export default AdminDashboard;
