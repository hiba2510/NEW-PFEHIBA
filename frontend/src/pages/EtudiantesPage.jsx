import React, { useState } from 'react';

const EtudiantesPage = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const studentsData = {
        1: [
            { id: "YM", name: "Yasmine Mansour", email: "y.mansour@univ-aegis.tn", badge: "88219", faculty: "Informatique de Gestion", room: "Bloc A, Ch. 402", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" },
            { id: "MT", name: "Mariem Trabelsi", email: "m.trabelsi@univ-aegis.tn", badge: "90124", faculty: "Économie", room: "Bloc B, Ch. 112", statusS1: "PAYÉ", statusS2: "EN ATTENTE", accountStatus: "Bloqué" },
            { id: "SB", name: "Samiha Ben Amor", email: "s.benamor@univ-aegis.tn", badge: "77218", faculty: "Gestion", room: "Bloc A, Ch. 05", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" },
            { id: "SJ", name: "Sonia Jendoubi", email: "s.jendoubi@univ-aegis.tn", badge: "81552", faculty: "ISBS", room: "Bloc A, Ch. 221", statusS1: "PAYÉ", statusS2: "EN ATTENTE", accountStatus: "Actif" }
        ],
        2: [
            { id: "AB", name: "Amira Belhadj", email: "a.belhadj@univ-aegis.tn", badge: "82341", faculty: "Lettres", room: "Bloc C, Ch. 301", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" },
            { id: "FK", name: "Fatma Kallel", email: "f.kallel@univ-aegis.tn", badge: "85562", faculty: "Droit", room: "Bloc A, Ch. 105", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" },
            { id: "LH", name: "Leila Hamdi", email: "l.hamdi@univ-aegis.tn", badge: "87723", faculty: "Médecine", room: "Bloc B, Ch. 412", statusS1: "EN ATTENTE", statusS2: "EN ATTENTE", accountStatus: "Bloqué" },
            { id: "RG", name: "Rim Gharbi", email: "r.gharbi@univ-aegis.tn", badge: "89901", faculty: "Beaux Arts", room: "Bloc D, Ch. 202", statusS1: "PAYÉ", statusS2: "EN ATTENTE", accountStatus: "Actif" }
        ],
        3: [
            { id: "ZK", name: "Zohra Khammassi", email: "z.khammassi@univ-aegis.tn", badge: "84432", faculty: "SVT", room: "Bloc C, Ch. 101", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" },
            { id: "ND", name: "Nour Dridi", email: "n.dridi@univ-aegis.tn", badge: "81123", faculty: "Psychologie", room: "Bloc A, Ch. 315", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" },
            { id: "IH", name: "Ines Hadda", email: "i.hadda@univ-aegis.tn", badge: "80094", faculty: "Architecture", room: "Bloc B, Ch. 210", statusS1: "EN ATTENTE", statusS2: "EN ATTENTE", accountStatus: "Actif" },
            { id: "SJ", name: "Salma Jaber", email: "s.jaber@univ-aegis.tn", badge: "86657", faculty: "Journalisme", room: "Bloc D, Ch. 110", statusS1: "PAYÉ", statusS2: "PAYÉ", accountStatus: "Actif" }
        ]
    };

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
                        <img src="https://ui-avatars.com/api/?name=A&background=random&color=fff" alt="Avatar" width="100%" height="100%" />
                    </div>
                </div>
            </header>

                <div className="p-4 flex-grow-1">
                    <div className="d-flex justify-content-between align-items-end mb-4">
                        <div>
                            <h1 className="fw-bold fs-2" style={{ color: '#1a202c' }}>Étudiantes</h1>
                            <p className="text-muted fs-6 mb-0">Gestion globale de la base de données des résidentes.</p>
                        </div>
                        <div className="d-flex gap-3">
                            <button className="btn btn-outline-primary bg-white fw-bold d-flex align-items-center gap-2" style={{ color: '#0b408b', borderColor: '#e2e8f0', borderRadius: '8px' }}>
                                <i className="bi bi-file-earmark-arrow-down"></i> Exporter CSV
                            </button>
                            <button className="btn btn-primary-ibn FW-BOLD d-flex align-items-center gap-2" onClick={() => window.location.href='/inscription'}>
                                <i className="bi bi-person-plus"></i> Nouvelle Étudiante
                            </button>
                        </div>
                    </div>

                    <div className="d-flex gap-3 mb-4">
                        <div className="card border-0 shadow-sm rounded-4 flex-grow-1 p-3 d-flex flex-row align-items-center">
                            <span className="fw-bold text-muted me-3" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>FILTRES :</span>
                            <div className="d-flex gap-4">
                                <div className="d-flex align-items-center text-ibn-blue fw-bold cursor-pointer">
                                    Tous les Blocs <i className="bi bi-chevron-down ms-2 text-muted" style={{ fontSize: '0.8rem' }}></i>
                                </div>
                                <div className="d-flex align-items-center text-ibn-blue fw-bold cursor-pointer bg-transparent">
                                    <select className="form-select border-0 text-ibn-blue fw-bold bg-transparent shadow-none" style={{ cursor: 'pointer', paddingLeft: 0, paddingRight: '30px', backgroundImage: 'url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 16 16\'%3e%3cpath fill=\'none\' stroke=\'%236c757d\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'m2 5 6 6 6-6\'/%3e%3c/svg%3e")' }}>
                                        <option value="all">Tous les Statuts</option>
                                        <option value="retard">Retard Paiement</option>
                                        <option value="non_paye">Non Payé</option>
                                        <option value="entree_non_securise">Entrée Non Sécurisée</option>
                                    </select>
                                </div>
                            </div>
                            <button className="btn btn-primary-ibn ms-auto rounded-3 p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                <i className="bi bi-filter"></i>
                            </button>
                        </div>
                        <div className="card shadow-sm rounded-4 text-white p-3 d-flex flex-row align-items-center justify-content-between bg-ibn-blue" style={{ minWidth: '280px', border: 'none' }}>
                            <div className="icon-box text-white bg-white bg-opacity-25 rounded mb-0 me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <i className="bi bi-people fs-5"></i>
                            </div>
                            <div>
                                <div className="text-uppercase opacity-75 fw-bold" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>TOTAL RÉSIDENTES</div>
                                <div className="d-flex align-items-center gap-3">
                                    <h3 className="fw-bold mb-0">999</h3>
                                    <span className="fw-bold opacity-75" style={{ fontSize: '0.7rem' }}>+12 CE MOIS</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                        <table className="table mb-0 align-middle">
                            <thead style={{ backgroundColor: '#f8f9fa' }}>
                                <tr>
                                    <th className="text-muted fw-bold py-3 px-4 border-bottom-0" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>NOM COMPLET</th>
                                    <th className="text-muted fw-bold py-3 px-3 border-bottom-0" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>ID BADGE</th>
                                    <th className="text-muted fw-bold py-3 px-3 border-bottom-0" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>FACULTÉ / ANNÉE</th>
                                    <th className="text-muted fw-bold py-3 px-3 border-bottom-0" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>LOGEMENT</th>
                                    <th className="text-muted fw-bold py-3 px-3 border-bottom-0" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>PAIEMENTS</th>
                                    <th className="text-muted fw-bold py-3 px-3 border-bottom-0" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>STATUT COMPTE</th>
                                    <th className="text-muted fw-bold py-3 px-4 border-bottom-0 text-end" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentsData[currentPage].map((student, index) => (
                                    <tr key={index}>
                                        <td className="px-4 py-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                                    style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        backgroundColor: student.accountStatus === "Bloqué" ? "#e2e8f0" : (student.id === "SB" ? "rgba(220, 53, 69, 0.1)" : "#e6f0fa"),
                                                        color: student.id === "SB" ? "#dc3545" : "#0d6efd"
                                                    }}>{student.id}</div>
                                                <div>
                                                    <div className="fw-bold" style={{ color: '#343a40', fontSize: '0.95rem' }}>{student.name}</div>
                                                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>{student.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3 text-muted" style={{ fontSize: '0.85rem' }}>#RFID-<br />{student.badge}</td>
                                        <td className="px-3 py-3" style={{ fontSize: '0.9rem', color: '#495057' }}>{student.faculty}</td>
                                        <td className="px-3 py-3">
                                            <div className="d-flex align-items-center fw-bold" style={{ fontSize: '0.9rem', color: '#495057' }}>
                                                <i className="bi bi-door-closed me-2 text-ibn-blue"></i> {student.room}
                                            </div>
                                        </td>
                                        <td className="px-3 py-3" style={{ fontSize: '0.85rem' }}>
                                            <div className="mb-1">S1 (72,5): <span className={`badge bg-opacity-10 ${student.statusS1 === "PAYÉ" ? "bg-primary text-primary" : "bg-danger text-danger"}`}>{student.statusS1}</span></div>
                                            <div>S2 (50,5): <span className={`badge bg-opacity-10 ${student.statusS2 === "PAYÉ" ? "bg-primary text-primary" : "bg-danger text-danger"}`}>{student.statusS2}</span></div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className={`${student.accountStatus === "Actif" ? "text-success" : "text-danger"} fw-bold d-flex align-items-center gap-2`} style={{ fontSize: '0.85rem' }}>
                                                <div className={`rounded-circle ${student.accountStatus === "Actif" ? "bg-success" : "bg-danger"}`} style={{ width: '6px', height: '6px' }}></div> {student.accountStatus}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <i className="bi bi-three-dots text-muted cursor-pointer fs-5"></i>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="bg-light p-3 border-top px-4 d-flex justify-content-between align-items-center">
                            <span className="text-muted fw-semibold" style={{ fontSize: '0.85rem' }}>Affichage de 1-4 sur 999 étudiantes</span>
                            <div className="d-flex align-items-center gap-3 text-ibn-blue fw-bold" style={{ fontSize: '1.2rem' }}>
                                <i className="bi bi-chevron-left" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}></i>
                                {[1, 2, 3].map(page => (
                                    <div key={page}
                                        className={`rounded d-flex align-items-center justify-content-center ${currentPage === page ? "bg-ibn-blue text-white" : "text-ibn-blue"}`}
                                        style={{ width: '35px', height: '35px', cursor: 'pointer' }}
                                        onClick={() => setCurrentPage(page)}>{page}</div>
                                ))}
                                <i className="bi bi-chevron-right" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}></i>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    );
};

export default EtudiantesPage;
