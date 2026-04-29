import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
    const [role, setRole] = useState('DIRECTION');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Note: En mode dev sans le backend lié, on met juste un log. Pour l'intégration API :
            const response = await axios.post('http://localhost:8080/api/auth/login', { email, password });
            localStorage.setItem('token', response.data.token);
            if (response.data.role === 'ADMIN') navigate('/admin');
            else navigate('/agent');
        } catch (error) {
            console.error("Erreur de connexion", error);
            alert("Identifiants invalides");
        }
    };

    return (
        <div className="container-fluid p-0">
            <div className="row g-0">
                {/* Left Panel */}
                <div className="col-lg-6 login-left-panel d-none d-lg-flex position-relative">
                    <div>
                        <div className="d-flex align-items-center mb-5">
                            <div className="bg-white text-ibn-blue rounded p-2 me-3" style={{ width: '45px', height: '45px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <i className="bi bi-bank fs-4"></i>
                            </div>
                            <h2 className="mb-0 fw-bold fs-4">IBN JAZZAR</h2>
                        </div>

                        <h1 className="display-4 fw-bold mb-4" style={{ lineHeight: 1.2 }}>
                            Gestion Intelligente<br />de l'Habitat<br />Universitaire.
                        </h1>
                        <p className="fs-5 opacity-75" style={{ maxWidth: '450px' }}>
                            Une plateforme sécurisée dédiée à l'excellence administrative et au bien-être de nos résidentes.
                        </p>
                    </div>

                    <div className="d-flex gap-5 mt-auto">
                        <div>
                            <h2 className="fw-bold mb-0">450+</h2>
                            <p className="opacity-75 mb-0 text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>ÉTUDIANTES</p>
                        </div>
                        <div className="border-start border-light border-opacity-25 ps-5">
                            <h2 className="fw-bold mb-0">24/7</h2>
                            <p className="opacity-75 mb-0 text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>SÉCURISÉ</p>
                        </div>
                    </div>
                </div>

                {/* Right Panel */}
                <div className="col-12 col-lg-6 login-right-panel align-items-center">
                    <div style={{ maxWidth: '400px', width: '100%' }}>
                        <h2 className="fw-bold mb-3" style={{ color: '#212529' }}>Bienvenue</h2>
                        <p className="text-muted mb-5">Veuillez renseigner vos identifiants pour accéder à l'administration.</p>

                        <form onSubmit={handleLogin}>
                            <div className="mb-4">
                                <label className="form-label fw-bold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>PROFIL UTILISATEUR</label>
                                <div className="d-flex gap-2">
                                    <div className={`role-btn ${role === 'DIRECTION' ? 'active' : ''}`} onClick={() => setRole('DIRECTION')}>
                                        <i className="bi bi-person-badge"></i>
                                        DIRECTION
                                    </div>
                                    <div className={`role-btn ${role === 'SÉCURITÉ' ? 'active' : ''}`} onClick={() => setRole('SÉCURITÉ')}>
                                        <i className="bi bi-shield-check"></i>
                                        SÉCURITÉ
                                    </div>
                                    <div className={`role-btn ${role === 'ÉTUDIANTE' ? 'active' : ''}`} onClick={() => setRole('ÉTUDIANTE')}>
                                        <i className="bi bi-mortarboard"></i>
                                        ÉTUDIANTE
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-bold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>IDENTIFIANT OU EMAIL</label>
                                <div className="custom-input-group">
                                    <i className="bi bi-at fs-5"></i>
                                    <input
                                        type="email"
                                        className="custom-input"
                                        placeholder="nom@foyer-jazzar.tn"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="d-flex justify-content-between">
                                    <label className="form-label fw-bold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>MOT DE PASSE</label>
                                    <a href="#" className="text-decoration-none fw-semibold text-ibn-blue" style={{ fontSize: '0.85rem' }}>Oublié ?</a>
                                </div>
                                <div className="custom-input-group">
                                    <i className="bi bi-lock"></i>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="custom-input"
                                        placeholder="••••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} ms-auto pe-auto`} style={{ cursor: 'pointer' }} onClick={() => setShowPassword(!showPassword)}></i>
                                </div>
                            </div>

                            <div className="mb-4 form-check">
                                <input type="checkbox" className="form-check-input" id="remember" />
                                <label className="form-check-label text-muted" htmlFor="remember" style={{ fontSize: '0.9rem' }}>Rester connecté</label>
                            </div>

                            <button type="submit" className="btn btn-primary-ibn w-100 text-white d-flex justify-content-between align-items-center">
                                <span>Accéder au Tableau de Bord</span>
                                <i className="bi bi-arrow-right"></i>
                            </button>
                        </form>

                        <div className="mt-5 text-center px-4">
                            <p className="text-muted" style={{ fontSize: '0.75rem' }}>
                                En cas de problème technique, veuillez contacter le service informatique du foyer
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
