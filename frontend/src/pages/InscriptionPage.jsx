import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InscriptionPage = () => {
    const navigate = useNavigate();
    const [healthStatus, setHealthStatus] = useState('Standard');
    const [level, setLevel] = useState('L1');

    return (
        <div className="flex-grow-1 d-flex flex-column">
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

            <div className="p-5">
                {/* Header */}
                <div className="mb-4">
                    <h3 className="fw-bold mb-2" style={{ color: '#0b408b' }}>Inscription Nouvelle Étudiante</h3>
                    <p className="text-muted" style={{ fontSize: '0.95rem' }}>Veuillez compléter tous les champs requis pour finaliser l'enregistrement de la résidente.</p>
                </div>

                <div className="row">
                    {/* Left Column: Form Sections */}
                    <div className="col-lg-8">

                        {/* Section 1: Informations Personnelles */}
                        <div className="bg-white p-4 mb-4" style={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #f8f9fa' }}>
                            <div className="fw-bold d-flex align-items-center gap-2 mb-4" style={{ fontSize: '1.05rem', color: '#1e293b' }}>
                                <i className="bi bi-person-fill" style={{ color: '#0b408b' }}></i> Informations Personnelles
                            </div>

                            <div className="row g-4 mb-4">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>NOM</label>
                                    <input type="text" className="form-control" placeholder="Entrez le nom" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>PRÉNOM</label>
                                    <input type="text" className="form-control" placeholder="Entrez le prénom" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>

                            <div className="row g-4 mb-4">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>CIN (8 CHIFFRES)</label>
                                    <input type="text" className="form-control" placeholder="Ex: 01234567" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>TÉLÉPHONE</label>
                                    <input type="text" className="form-control" placeholder="+216 -- --- ---" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>

                            <div className="row g-4 mb-4">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>DATE DE NAISSANCE</label>
                                    <input type="date" className="form-control" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500, color: '#64748b' }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>ANNÉE DU BAC</label>
                                    <input type="text" className="form-control" placeholder="AAAA" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>

                            <div className="row g-4">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>ADRESSE RÉSIDENTIELLE</label>
                                    <input type="text" className="form-control" placeholder="Rue, Ville, Code Postal" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>E-MAIL</label>
                                    <input type="email" className="form-control" placeholder="exemple@email.com" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Cursus Universitaire */}
                        <div className="bg-white p-4 mb-4" style={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #f8f9fa' }}>
                            <div className="fw-bold d-flex align-items-center gap-2 mb-4" style={{ fontSize: '1.05rem', color: '#1e293b' }}>
                                <i className="bi bi-mortarboard-fill" style={{ color: '#0b408b' }}></i> Cursus Universitaire
                            </div>

                            <div className="mb-4">
                                <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>FACULTÉ / INSTITUT</label>
                                <input type="text" className="form-control" placeholder="Nom de l'établissement d'enseignement supérieur" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                            </div>

                            <div className="row g-4">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>NIVEAU D'ÉTUDE</label>
                                    <div className="d-flex">
                                        {['L1', 'L2', 'L3', 'M1', 'M2'].map((lvl, i) => (
                                            <button key={lvl} 
                                                onClick={() => setLevel(lvl)}
                                                style={{
                                                    flex: 1,
                                                    border: '1px solid',
                                                    borderColor: level === lvl ? '#0b408b' : '#cbd5e1',
                                                    backgroundColor: level === lvl ? 'white' : 'transparent',
                                                    color: level === lvl ? '#0b408b' : '#64748b',
                                                    fontWeight: 'bold',
                                                    padding: '0.6rem 0',
                                                    boxShadow: level === lvl ? '0 0 0 1px #0b408b' : 'none',
                                                    zIndex: level === lvl ? 1 : 0,
                                                    position: 'relative',
                                                    marginLeft: i > 0 ? '-1px' : '0',
                                                    borderTopLeftRadius: i === 0 ? '6px' : '0',
                                                    borderBottomLeftRadius: i === 0 ? '6px' : '0',
                                                    borderTopRightRadius: i === 4 ? '6px' : '0',
                                                    borderBottomRightRadius: i === 4 ? '6px' : '0',
                                                }}>
                                                {lvl}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>SPÉCIALITÉ / FILIÈRE</label>
                                    <input type="text" className="form-control" placeholder="Ex: Informatique, Médecine..." style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Contact & Urgence */}
                        <div className="bg-white p-4 mb-lg-0" style={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #f8f9fa' }}>
                            <div className="fw-bold d-flex align-items-center gap-2 mb-4" style={{ fontSize: '1.05rem', color: '#1e293b' }}>
                                <i className="bi bi-people-fill" style={{ color: '#0b408b' }}></i> Contact & Urgence
                            </div>

                            <h6 className="fw-bold mb-3" style={{ fontSize: '0.85rem', color: '#475569' }}><i className="bi bi-person me-2"></i> Informations du Père</h6>
                            <div className="row g-4 mb-4">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>NOM DU PÈRE</label>
                                    <input type="text" className="form-control" placeholder="Nom du père" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>PRÉNOM DU PÈRE</label>
                                    <input type="text" className="form-control" placeholder="Prénom du père" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-12 mt-3">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>TÉLÉPHONE DU PÈRE</label>
                                    <input type="text" className="form-control" placeholder="+216 -- --- ---" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>

                            <h6 className="fw-bold mb-3 mt-4" style={{ fontSize: '0.85rem', color: '#475569' }}><i className="bi bi-person me-2"></i> Informations de la Mère</h6>
                            <div className="row g-4 mb-2">
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>NOM DE LA MÈRE</label>
                                    <input type="text" className="form-control" placeholder="Nom de la mère" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>PRÉNOM DE LA MÈRE</label>
                                    <input type="text" className="form-control" placeholder="Prénom de la mère" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                                <div className="col-md-12 mt-3">
                                    <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>TÉLÉPHONE DE LA MÈRE</label>
                                    <input type="text" className="form-control" placeholder="+216 -- --- ---" style={{ backgroundColor: '#e2e8f0', border: 'none', padding: '0.8rem 1rem', fontSize: '0.9rem', fontWeight: 500 }} />
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Settings & Validation */}
                    <div className="col-lg-4">

                        {/* Section: Photo */}
                        <div className="bg-white text-center mb-4" style={{ padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #f8f9fa' }}>
                            <div className="fw-bold mb-3" style={{ fontSize: '0.75rem', letterSpacing: '1px', color: '#475569' }}>PHOTO DE PROFIL</div>
                            <div className="d-flex flex-column align-items-center justify-content-center mb-3" style={{ border: '2px dashed #cbd5e1', backgroundColor: '#f1f5f9', borderRadius: '8px', height: '200px', cursor: 'pointer', padding: '2rem' }}>
                                <i className="bi bi-camera fs-1 mb-2 text-muted"></i>
                                <p className="mb-0 text-muted" style={{ fontSize: '0.85rem', fontWeight: 500 }}>Déposez votre photo<br />d'identité ici ou cliquez<br />pour parcourir</p>
                            </div>
                            <p className="text-muted mb-3" style={{ fontSize: '0.65rem', fontStyle: 'italic' }}>Format accepté: JPG, PNG (Max 2Mo). Fond blanc recommandé.</p>
                            <button className="btn fw-bold" style={{ color: '#0b408b', background: 'transparent', border: 'none', fontSize: '0.9rem' }}>
                                <i className="bi bi-upload me-2"></i> Modifier la photo
                            </button>
                        </div>

                        {/* Section: Santé */}
                        <div className="bg-white mb-4" style={{ padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #f8f9fa' }}>
                            <div className="fw-bold mb-3" style={{ fontSize: '0.75rem', letterSpacing: '1px', color: '#475569' }}>ÉTAT DE SANTÉ</div>

                            {['Standard', 'Handicap', 'Maladie Chronique'].map(status => {
                                const isActive = healthStatus === status;
                                return (
                                    <div key={status} onClick={() => setHealthStatus(status)}
                                        className="d-flex align-items-center gap-3 mb-2"
                                        style={{
                                            border: '1px solid',
                                            borderColor: isActive ? '#0b408b' : '#e2e8f0',
                                            borderWidth: isActive ? '2px' : '1px',
                                            borderRadius: '8px',
                                            padding: '1rem',
                                            cursor: 'pointer',
                                            fontWeight: 600,
                                            color: isActive ? '#0b408b' : '#475569',
                                            backgroundColor: isActive ? '#f8faff' : 'transparent',
                                            margin: isActive ? '0 -1px 0.8rem -1px' : '0 0 0.8rem 0'
                                        }}>
                                        <div style={{
                                            width: '18px', height: '18px', borderRadius: '50%',
                                            border: `2px solid ${isActive ? '#0b408b' : '#cbd5e1'}`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {isActive && <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#0b408b' }}></div>}
                                        </div>
                                        {status}
                                    </div>
                                )
                            })}

                            <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                                <div className="d-flex align-items-start gap-2" style={{ color: '#0b408b' }}>
                                    <i className="bi bi-info-circle-fill mt-1"></i>
                                    <p className="mb-0" style={{ fontSize: '0.75rem', lineHeight: 1.4, fontWeight: 500 }}>Note : Les cas de santé prioritaires sont affectés au <strong>1er étage</strong> pour faciliter l'accès.</p>
                                </div>
                            </div>
                        </div>

                        {/* Section: Validation */}
                        <div style={{ padding: '1.5rem', backgroundColor: '#e2e8f0', borderRadius: '12px' }}>
                            <label className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>BADGE RFID (UNIQUE ID)</label>
                            
                            <div className="position-relative mb-4">
                                <i className="bi bi-upc-scan text-muted" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.1rem' }}></i>
                                <input type="text" className="form-control shadow-sm" placeholder="Scannez ou entrez ID" 
                                    style={{ padding: '1rem', paddingLeft: '3rem', borderRadius: '6px', fontWeight: 'bold', border: 'none' }} />
                            </div>

                            <button className="btn shadow-sm mb-3 d-flex justify-content-center align-items-center gap-2" 
                                style={{ backgroundColor: '#0b408b', color: 'white', fontWeight: 'bold', padding: '1rem', borderRadius: '6px', width: '100%', border: 'none', fontSize: '1rem' }}>
                                <i className="bi bi-person-add"></i> Valider l'inscription
                            </button>

                            <div className="text-center">
                                <a href="#" onClick={(e) => { e.preventDefault(); navigate('/etudiantes'); }} className="text-decoration-none fw-bold" style={{ color: '#475569', fontSize: '0.9rem' }}>Annuler & Retour</a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default InscriptionPage;
