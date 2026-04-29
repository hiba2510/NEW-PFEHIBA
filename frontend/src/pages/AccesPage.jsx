import React, { useState } from 'react';

const AccesPage = () => {
    const [showModal, setShowModal] = useState(false);
    const [messageSent, setMessageSent] = useState(false);

    // Liste des étudiantes avec différents scénarios
    const etudiantesData = [
        {
            id: 'impaye',
            nom: "Anissa Mahmoudi",
            matricule: "#AE2024-102",
            chambre: "Aile Sud (C-112)",
            avatar: "AM",
            statusGlobal: "RESTREINT",
            badgePrincipal: { text: "EN RETARD DE PAIEMENT", color: "#ea580c", bg: "#ffedd5" },
            restriction: { titre: "MOTIF DE RESTRICTION :", desc: "Impayé Semestre 1 (72,5 DT)", color: "#b91c1c", bg: "#fef2f2", border: "#fecaca" },
            statBox: {
                icon: "bi-credit-card",
                titre: "ÉTAT DES PAIEMENTS (SEMESTRE 1)",
                sousTitre: "Solde restant: 72,5 DT",
                boxLabel: "TOTAL IMPAYÉ (SEMESTRE 1)",
                boxValue: "72,5 DT",
                boxBadge: "EN RETARD",
                boxDesc: "Mois concernés: Nov, Déc",
                colorClass: "text-danger",
                bgClass: "#fef2f2",
                borderClass: "#fca5a5"
            },
            historique: [
                { date: "08 Nov", mois: "2023", heure: "21:15", statut: "RETARD (1H15)", statutColor: "danger", statutBg: "#fee2e2", obs: "Retard récurrent hors horaires" },
                { date: "07 Nov", mois: "2023", heure: "18:30", statut: "NORMAL", statutColor: "success", statutBg: "#dcfce7", obs: "—" },
                { date: "06 Nov", mois: "2023", heure: "22:04", statut: "REFUSÉ", statutColor: "danger", statutBg: "#fee2e2", obs: "Double entrée détectée" }
            ],
            btnAction: "danger" // Le bouton rouge est suggéré
        },
        {
            id: 'retard',
            nom: "Sarra Ben Youssef",
            matricule: "#AE2024-305",
            chambre: "Bloc Principal (A-204)",
            avatar: "SB",
            statusGlobal: "SOUS SURVEILLANCE",
            badgePrincipal: { text: "INFRACTION HORAIRE", color: "#7c3aed", bg: "#ede9fe" },
            restriction: { titre: "ALERTE DISCIPLINAIRE :", desc: "Dépassement de couvre-feu répété", color: "#6d28d9", bg: "#f5f3ff", border: "#ddd6fe" },
            statBox: {
                icon: "bi-moon-stars",
                titre: "PONCTUALITÉ & COUVRE-FEU",
                sousTitre: "Limite autorisée: 20h00",
                boxLabel: "CUMUL DES RETARDS (CE MOIS)",
                boxValue: "4h 30m",
                boxBadge: "CRITIQUE",
                boxDesc: "3 avertissements envoyés",
                colorClass: "text-purple",
                bgClass: "#f5f3ff",
                borderClass: "#c4b5fd"
            },
            historique: [
                { date: "Auj.", mois: "Nov", heure: "23:45", statut: "RETARD GRAVE", statutColor: "purple", statutBg: "#ede9fe", obs: "Déclaration d'incident requise" },
                { date: "Hier", mois: "Nov", heure: "21:10", statut: "RETARD (1H10)", statutColor: "danger", statutBg: "#fee2e2", obs: "Avertissement oral donné" },
                { date: "Av-Hier", mois: "Nov", heure: "20:05", statut: "LIMITE", statutColor: "warning", statutBg: "#fef3c7", obs: "—" }
            ],
            btnAction: "warning" // Action à déterminer (avertissement)
        },
        {
            id: 'suspendu',
            nom: "Rim Gharbi",
            matricule: "#AE2024-442",
            chambre: "Bloc C (C-330)",
            avatar: "RG",
            statusGlobal: "BLOQUÉ",
            badgePrincipal: { text: "ACCÈS SUSPENDU", color: "#991b1b", bg: "#fef2f2" },
            restriction: { titre: "DÉCISION ADMINISTRATIVE :", desc: "Exclusion temporaire (3 jours)", color: "#7f1d1d", bg: "#fef2f2", border: "#fca5a5" },
            statBox: {
                icon: "bi-shield-lock",
                titre: "SÉCURITÉ & DISCIPLINE",
                sousTitre: "Décision du Conseil",
                boxLabel: "FIN DE LA SUSPENSION",
                boxValue: "12 Nov 2023",
                boxBadge: "BLOQUÉ",
                boxDesc: "Carte RFID désactivée",
                colorClass: "text-danger",
                bgClass: "#fef2f2",
                borderClass: "#fca5a5"
            },
            historique: [
                { date: "Hier", mois: "Nov", heure: "14:20", statut: "TENTATIVE", statutColor: "danger", statutBg: "#fee2e2", obs: "Carte bloquée - Accès refusé" },
                { date: "05 Nov", mois: "2023", heure: "09:00", statut: "INCIDENT", statutColor: "danger", statutBg: "#fee2e2", obs: "Altercation signalée" },
                { date: "04 Nov", mois: "2023", heure: "18:00", statut: "NORMAL", statutColor: "success", statutBg: "#dcfce7", obs: "—" }
            ],
            btnAction: "danger"
        }
    ];

    const [selectedStudentId, setSelectedStudentId] = useState('impaye');
    const currentData = etudiantesData.find(e => e.id === selectedStudentId);

    const handleSendMessage = () => {
        setShowModal(false);
        setMessageSent(true);
        setTimeout(() => setMessageSent(false), 4000);
    };

    return (
        <div className="p-4 flex-grow-1 position-relative" style={{ backgroundColor: '#f8fafc' }}>
            {/* Toast Success Alert */}
            {messageSent && (
                <div className="position-absolute top-0 start-50 translate-middle-x mt-4" style={{ zIndex: 1060 }}>
                    <div className="alert alert-success d-flex align-items-center shadow-lg rounded-4 border-0" role="alert" style={{ backgroundColor: '#10b981', color: 'white', minWidth: '350px' }}>
                        <i className="bi bi-check-circle-fill fs-4 me-3"></i>
                        <div>
                            <div className="fw-bold">Message envoyé avec succès !</div>
                            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>L'étudiante {currentData.nom} a été notifiée.</div>
                        </div>
                        <button type="button" className="btn-close btn-close-white ms-auto" onClick={() => setMessageSent(false)}></button>
                    </div>
                </div>
            )}

            {/* Modal de Contact */}
            {showModal && (
                <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content rounded-4 border-0 shadow-lg">
                            <div className="modal-header border-bottom-0 pb-0 mt-2 mx-2">
                                <h5 className="modal-title fw-bold d-flex align-items-center gap-2" style={{ color: '#1e3a8a' }}>
                                    <div className="rounded p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#e6f0fa', color: '#1e3a8a' }}>
                                        <i className="bi bi-envelope-paper"></i>
                                    </div>
                                    Nouveau Message
                                </h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body pt-4 mx-2">
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>DESTINATAIRE</label>
                                    <div className="form-control bg-light fw-bold text-dark border-0">{currentData.nom} ({currentData.matricule})</div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>OBJET</label>
                                    <input type="text" className="form-control fw-bold border" defaultValue={`Avertissement : ${currentData.badgePrincipal.text}`} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>MESSAGE</label>
                                    <textarea className="form-control border" rows="6" defaultValue={`Bonjour ${currentData.nom.split(' ')[0]},\n\nCeci est une notification officielle de l'administration concernant votre dossier :\n\n- Motif : ${currentData.restriction.desc}\n\nMerci de régulariser votre situation dans les plus brefs délais afin de maintenir vos accès fonctionnels.\n\nCordialement,\nLa Direction`}></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-top-0 pt-0 mx-2 mb-2">
                                <button type="button" className="btn fw-bold rounded-3 text-muted" style={{ backgroundColor: '#f1f5f9' }} onClick={() => setShowModal(false)}>Annuler</button>
                                <button type="button" className="btn fw-bold rounded-3 px-4 d-flex align-items-center gap-2 text-white" style={{ backgroundColor: '#1e3a8a' }} onClick={handleSendMessage}>
                                    <i className="bi bi-send-fill"></i> Envoyer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold fs-3 mb-1" style={{ color: '#1e3a8a' }}>Contrôle d'Accès Individualisé</h1>
                    <p className="text-muted fs-6 mb-0">Analysez le profil, les paiements et l'historique d'accès.</p>
                </div>
                <div>
                    <span className="badge rounded-pill d-flex align-items-center gap-2 px-3 py-2" style={{ backgroundColor: '#e6f0fa', color: '#1e3a8a', fontWeight: 'bold' }}>
                        <div className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#1e3a8a' }}></div>
                        PORTAIL SÉCURISÉ ACTIF
                    </span>
                </div>
            </div>

            {/* Profile Selector (Creative Component) */}
            <div className="mb-4">
                <p className="fw-bold text-muted mb-2" style={{ fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Sélecteur d'Étudiante (Cas Pratiques) :</p>
                <div className="d-flex gap-3 overflow-auto pb-2">
                    {etudiantesData.map((student) => (
                        <button 
                            key={student.id}
                            onClick={() => setSelectedStudentId(student.id)}
                            className="btn text-start p-3 rounded-4 shadow-sm position-relative d-flex align-items-center gap-3"
                            style={{ 
                                backgroundColor: selectedStudentId === student.id ? '#1e3a8a' : '#ffffff',
                                color: selectedStudentId === student.id ? '#ffffff' : '#334155',
                                border: 'none',
                                minWidth: '240px',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold" 
                                 style={{ 
                                     width: '40px', height: '40px', 
                                     backgroundColor: selectedStudentId === student.id ? 'rgba(255,255,255,0.2)' : '#e2e8f0',
                                     color: selectedStudentId === student.id ? '#ffffff' : '#475569'
                                 }}>
                                {student.avatar}
                            </div>
                            <div>
                                <h6 className="fw-bold mb-0">{student.nom}</h6>
                                <small style={{ opacity: selectedStudentId === student.id ? 0.8 : 0.6, fontSize: '0.75rem' }}>{student.statusGlobal}</small>
                            </div>
                            {selectedStudentId === student.id && (
                                <i className="bi bi-check-circle-fill position-absolute" style={{ top: '10px', right: '10px', color: '#3b82f6' }}></i>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Card */}
            <div className="card border-0 shadow-sm rounded-4 mb-4" style={{ overflow: 'hidden', transition: 'all 0.3s ease' }}>
                <div className="card-header bg-white border-0 p-4 pb-0 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0 d-flex align-items-center gap-3" style={{ color: '#1e3a8a' }}>
                        <div className="rounded p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#e6f0fa', color: '#1e3a8a' }}>
                            <i className="bi bi-person-badge fs-5"></i>
                        </div>
                        Détails du Statut Étudiante
                    </h5>
                    <span className="text-muted fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>SCAN RFID: À L'INSTANT</span>
                </div>
                
                <div className="card-body p-4">
                    <div className="row g-4">
                        {/* Left Column - Student Info & Actions */}
                        <div className="col-lg-4 border-end position-relative">
                            <div className="text-center mb-4">
                                <h3 className="fw-bold mb-1" style={{ color: '#1e293b' }}>{currentData.nom}</h3>
                                <p className="text-muted fw-bold mb-3" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>MATRICULE: {currentData.matricule}</p>
                                <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
                                    <span className="badge text-dark border px-3 py-2 rounded-pill fw-medium" style={{ backgroundColor: '#f1f5f9' }}>{currentData.chambre}</span>
                                    <span className="badge px-3 py-2 rounded-pill fw-bold" style={{ backgroundColor: currentData.badgePrincipal.bg, color: currentData.badgePrincipal.color }}>
                                        {currentData.badgePrincipal.text}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="d-flex flex-column gap-3 mb-4">
                                <button className="btn fw-bold py-3 rounded-3 d-flex justify-content-center align-items-center gap-2 text-white" 
                                    style={{ 
                                        backgroundColor: currentData.btnAction === 'success' ? '#10b981' : '#f1f5f9', 
                                        color: currentData.btnAction === 'success' ? 'white' : '#94a3b8',
                                        border: 'none', 
                                        boxShadow: currentData.btnAction === 'success' ? '0 4px 6px rgba(16, 185, 129, 0.2)' : 'none',
                                        opacity: currentData.btnAction === 'success' ? 1 : 0.6
                                    }}>
                                    <i className="bi bi-check-circle fs-5"></i> AUTORISER L'ACCÈS
                                </button>
                                <button className="btn fw-bold py-3 rounded-3 d-flex justify-content-center align-items-center gap-2 text-white" 
                                    style={{ 
                                        backgroundColor: currentData.btnAction === 'danger' ? '#b91c1c' : '#f1f5f9', 
                                        color: currentData.btnAction === 'danger' ? 'white' : '#94a3b8',
                                        border: 'none', 
                                        boxShadow: currentData.btnAction === 'danger' ? '0 4px 6px rgba(185, 28, 28, 0.2)' : 'none',
                                        opacity: currentData.btnAction === 'danger' ? 1 : 0.6
                                    }}>
                                    <i className="bi bi-slash-circle fs-5"></i> BLOQUER L'ACCÈS
                                </button>
                            </div>
                            
                            <div className="p-3 rounded-3 mb-4 text-center" style={{ backgroundColor: currentData.restriction.bg, border: `1px solid ${currentData.restriction.border}`, color: currentData.restriction.color }}>
                                <span className="fw-bold d-block mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>{currentData.restriction.titre}</span>
                                <span className="fw-bold">{currentData.restriction.desc}</span>
                            </div>
                            
                            <button className="btn w-100 fw-bold py-2 rounded-3 d-flex justify-content-center align-items-center gap-2" 
                                style={{ border: '1px solid #cbd5e1', color: '#475569', backgroundColor: 'transparent', transition: '0.2s' }} 
                                onMouseOver={(e) => e.target.style.backgroundColor = '#f1f5f9'} 
                                onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                                onClick={() => setShowModal(true)}>
                                <i className="bi bi-envelope"></i> Contacter l'Étudiante
                            </button>
                        </div>
                        
                        {/* Right Column - Financials/Delays & History */}
                        <div className="col-lg-8 ps-lg-4">
                            {/* Dynamic Stat Box */}
                            <div className="mb-5">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: '#1e3a8a', textTransform: 'uppercase' }}>
                                        <i className={`bi ${currentData.statBox.icon}`}></i> {currentData.statBox.titre}
                                    </h6>
                                    <span className="fw-bold" style={{ fontSize: '0.85rem', color: currentData.statBox.colorClass === 'text-success' ? '#166534' : (currentData.statBox.colorClass === 'text-purple' ? '#6d28d9' : '#dc3545') }}>{currentData.statBox.sousTitre}</span>
                                </div>
                                <div className="p-4 rounded-4 d-flex justify-content-between align-items-center" style={{ border: `1px solid ${currentData.statBox.borderClass}`, backgroundColor: currentData.statBox.bgClass }}>
                                    <div>
                                        <p className="fw-bold mb-1" style={{ fontSize: '0.8rem', letterSpacing: '0.5px', color: currentData.statBox.colorClass === 'text-success' ? '#166534' : (currentData.statBox.colorClass === 'text-purple' ? '#7c3aed' : '#ef4444') }}>{currentData.statBox.boxLabel}</p>
                                        <h2 className="fw-bold mb-0" style={{ color: currentData.statBox.colorClass === 'text-success' ? '#166534' : (currentData.statBox.colorClass === 'text-purple' ? '#6d28d9' : '#dc3545') }}>{currentData.statBox.boxValue}</h2>
                                    </div>
                                    <div className="text-end">
                                        <div className="d-inline-flex align-items-center gap-1 fw-bold mb-1" style={{ fontSize: '0.85rem', color: currentData.statBox.colorClass === 'text-success' ? '#166534' : (currentData.statBox.colorClass === 'text-purple' ? '#6d28d9' : '#dc3545') }}>
                                            <i className={currentData.statBox.colorClass === 'text-success' ? "bi bi-check-circle" : "bi bi-exclamation-circle"}></i> {currentData.statBox.boxBadge}
                                        </div>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>{currentData.statBox.boxDesc}</p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Entry History */}
                            <div>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: '#1e3a8a' }}>
                                        <i className="bi bi-clock-history"></i> HISTORIQUE DES ENTRÉES
                                    </h6>
                                </div>
                                <div className="table-responsive">
                                    <table className="table table-borderless mb-0">
                                        <thead>
                                            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                                                <th className="text-muted fw-bold" style={{ fontSize: '0.75rem', paddingBottom: '1rem' }}>DATE</th>
                                                <th className="text-muted fw-bold" style={{ fontSize: '0.75rem', paddingBottom: '1rem' }}>HEURE</th>
                                                <th className="text-muted fw-bold" style={{ fontSize: '0.75rem', paddingBottom: '1rem' }}>STATUT</th>
                                                <th className="text-muted fw-bold" style={{ fontSize: '0.75rem', paddingBottom: '1rem' }}>OBSERVATIONS</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentData.historique.map((hist, index) => (
                                                <tr key={index}>
                                                    <td className={`py-3 fw-bold ${index > 0 ? 'border-top' : ''}`} style={{ color: '#334155', borderColor: '#f1f5f9' }}>{hist.date}<br/><span className="text-muted fw-normal" style={{fontSize: '0.8rem'}}>{hist.mois}</span></td>
                                                    <td className={`py-3 fw-bold align-middle ${index > 0 ? 'border-top' : ''}`} style={{ color: '#334155', borderColor: '#f1f5f9' }}>{hist.heure}</td>
                                                    <td className={`py-3 align-middle ${index > 0 ? 'border-top' : ''}`} style={{ borderColor: '#f1f5f9' }}>
                                                        <span className="badge rounded-pill fw-bold px-3 py-2" style={{ backgroundColor: hist.statutBg, color: hist.statutColor === 'success' ? '#166534' : (hist.statutColor === 'danger' ? '#dc2626' : (hist.statutColor === 'warning' ? '#b45309' : '#6d28d9')) }}>
                                                            {hist.statut}
                                                        </span>
                                                    </td>
                                                    <td className={`py-3 align-middle text-muted ${index > 0 ? 'border-top' : ''}`} style={{ fontSize: '0.85rem', fontStyle: 'italic', borderColor: '#f1f5f9' }}>{hist.obs}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Live Camera Feed Simulation */}
            <div className="row mt-1">
                <div className="col-12">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden" style={{ backgroundColor: '#0f172a' }}>
                        <div className="d-flex align-items-center justify-content-between p-3 border-bottom border-secondary">
                            <h6 className="fw-bold mb-0 text-white d-flex align-items-center gap-2">
                                <div className="spinner-grow spinner-grow-sm text-danger" role="status"></div>
                                CAMÉRA EN DIRECT : PORTAIL PRINCIPAL
                            </h6>
                            <span className="badge bg-secondary text-white">Cam 04</span>
                        </div>
                        <div className="p-4 d-flex align-items-center justify-content-center text-center position-relative" style={{ minHeight: '120px', backgroundImage: 'radial-gradient(circle, #1e293b 10%, #0f172a 90%)' }}>
                            <div>
                                <i className="bi bi-person-bounding-box text-secondary" style={{ fontSize: '3rem', opacity: 0.5 }}></i>
                                <p className="text-secondary mt-2 mb-0 fw-bold" style={{ letterSpacing: '2px', fontSize: '0.8rem' }}>EN ATTENTE DE BADGE RFID...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AccesPage;
