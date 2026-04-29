import React, { useState } from 'react';

const AffectationsPage = () => {
    // We mock a selected student state to show the bottom bar
    const [selectedStudent, setSelectedStudent] = useState({
        id: 2,
        name: 'Amira Trabelsi',
        school: 'ESC - Economie',
        dossier: '#9104',
        type: 'PRIORITAIRE PMR',
        avatar: 'https://ui-avatars.com/api/?name=Amira+Trabelsi&background=fff4f2&color=d9381e',
        suggestedRoom: '102 (PMR)'
    });

    const [activeBloc, setActiveBloc] = useState('Bloc A');

    const studentsQueue = [
        { id: 1, name: 'Fatma Mansouri', school: 'FSEGS - Informatique de Gestion', dossier: '#9231', type: 'STANDARD', avatar: 'https://ui-avatars.com/api/?name=Fatma+Mansouri&background=e6f0fa&color=0b408b' },
        { id: 2, name: 'Amira Trabelsi', school: 'ESC - Economie', dossier: '#9104', type: 'PRIORITAIRE PMR', avatar: 'https://ui-avatars.com/api/?name=Amira+Trabelsi&background=fff4f2&color=d9381e' },
        { id: 3, name: 'Leila Jendoubi', school: 'FSEGS - Gestion', dossier: '#8892', type: 'STANDARD', avatar: 'https://ui-avatars.com/api/?name=Leila+Jendoubi&background=e6f0fa&color=0b408b' },
        { id: 4, name: 'Ines Gharbi', school: 'ISBS', dossier: '#9005', type: 'STANDARD', avatar: 'https://ui-avatars.com/api/?name=Ines+Gharbi&background=e6f0fa&color=0b408b' },
    ];

    const floors = [
        {
            name: '1er Étage',
            freeRooms: 8,
            rooms: [
                { id: '101', type: 'STANDARD', dispo: 1, total: 2 },
                { id: '102', type: 'PMR', dispo: 2, total: 2, isPmr: true },
                { id: '103', type: 'STANDARD', dispo: 1, total: 2 },
                { id: '104', type: 'STANDARD', dispo: 2, total: 2 }
            ]
        },
        {
            name: '2ème Étage',
            freeRooms: 12,
            rooms: [
                { id: '201', type: 'STANDARD', dispo: 1, total: 2 },
                { id: '202', type: 'STANDARD', dispo: 2, total: 2 },
                { id: '203', type: 'STANDARD', dispo: 1, total: 2 },
                { id: '204', type: 'STANDARD', dispo: 1, total: 2 }
            ]
        }
    ];

    return (
        <div className="flex-grow-1 d-flex flex-column position-relative" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: selectedStudent ? '100px' : '0', fontFamily: "'Inter', system-ui, sans-serif" }}>
            <style>
                {`
                @keyframes slideUpFade {
                    from { opacity: 0; transform: translateY(15px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulseRed {
                    0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.4); }
                    70% { box-shadow: 0 0 0 6px rgba(220, 38, 38, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
                }
                .hover-lift {
                    transition: transform 0.25s ease, box-shadow 0.25s ease;
                }
                .hover-lift:hover {
                    transform: translateY(-4px) scale(1.01);
                    box-shadow: 0 12px 24px -8px rgba(11, 64, 139, 0.15) !important;
                }
                .room-card {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .room-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 10px 20px -5px rgba(0,0,0,0.08) !important;
                    border-color: #cbd5e1 !important;
                }
                .animate-in-1 { animation: slideUpFade 0.4s ease-out 0.1s both; }
                .animate-in-2 { animation: slideUpFade 0.4s ease-out 0.2s both; }
                .animate-in-3 { animation: slideUpFade 0.4s ease-out 0.3s both; }
                .queue-scroll::-webkit-scrollbar { width: 6px; }
                .queue-scroll::-webkit-scrollbar-track { background: transparent; }
                .queue-scroll::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
                .queue-scroll::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
                .pmr-pulse { animation: pulseRed 2s infinite; }
                `}
            </style>
            {/* Topbar */}
            <header className="topbar bg-white px-4 py-3 d-flex justify-content-between align-items-center shadow-sm">
                <h5 className="mb-0 fw-bold" style={{ color: '#0b408b', fontSize: '1.25rem' }}>Gestion Ibn Jazzar</h5>
                <div className="d-flex align-items-center gap-4">
                    <div className="search-container position-relative">
                        <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                        <input type="text" className="form-control rounded-pill border-0 bg-light ps-5 fw-bold" placeholder="Rechercher une étudiante ou une chambre..." style={{ width: '350px', fontSize: '0.85rem' }} />
                    </div>
                    <div className="position-relative" style={{ cursor: 'pointer' }}>
                        <i className="bi bi-bell fs-5 text-muted"></i>
                        <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                    </div>
                    <i className="bi bi-question-circle fs-5 text-muted" style={{ cursor: 'pointer' }}></i>
                </div>
            </header>

            <div className="p-4 flex-grow-1 d-flex flex-column gap-4">
                {/* Stats Row */}
                <div className="d-flex justify-content-between align-items-center gap-4 animate-in-1">
                    <div className="d-flex gap-4">
                        <div className="card border-0 shadow-sm rounded-4 p-3 d-flex flex-row align-items-center gap-4 bg-white hover-lift position-relative overflow-hidden" style={{ minWidth: '220px' }}>
                            <div className="position-absolute top-0 start-0 h-100" style={{ width: '4px', backgroundColor: '#3b82f6' }}></div>
                            <div className="ps-2">
                                <div className="text-muted fw-bold text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>CHAMBRES LIBRES</div>
                                <div className="fs-2 fw-bolder text-dark" style={{ lineHeight: '1', letterSpacing: '-1px' }}>24</div>
                            </div>
                            <div className="ms-auto rounded-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', backgroundColor: '#eff6ff', color: '#0b408b' }}>
                                <i className="bi bi-door-closed fs-4"></i>
                            </div>
                        </div>
                        <div className="card border-0 shadow-sm rounded-4 p-3 d-flex flex-row align-items-center gap-4 bg-white hover-lift position-relative overflow-hidden" style={{ minWidth: '220px' }}>
                            <div className="position-absolute top-0 start-0 h-100" style={{ width: '4px', backgroundColor: '#10b981' }}></div>
                            <div className="ps-2">
                                <div className="text-muted fw-bold text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>LITS DISPONIBLES</div>
                                <div className="fs-2 fw-bolder text-dark" style={{ lineHeight: '1', letterSpacing: '-1px' }}>56</div>
                            </div>
                            <div className="ms-auto rounded-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', backgroundColor: '#ecfdf5', color: '#047857' }}>
                                <i className="bi bi-person-plus fs-4"></i>
                            </div>
                        </div>
                        <div className="card border-0 shadow-sm rounded-4 p-3 d-flex flex-row align-items-center gap-4 bg-white hover-lift position-relative overflow-hidden" style={{ minWidth: '220px' }}>
                            <div className="position-absolute top-0 start-0 h-100" style={{ width: '4px', backgroundColor: '#f59e0b' }}></div>
                            <div className="ps-2">
                                <div className="text-muted fw-bold text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>EN ATTENTE</div>
                                <div className="fs-2 fw-bolder text-dark" style={{ lineHeight: '1', letterSpacing: '-1px' }}>142</div>
                            </div>
                            <div className="ms-auto rounded-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', backgroundColor: '#fffbeb', color: '#b45309' }}>
                                <i className="bi bi-hourglass-split fs-4"></i>
                            </div>
                        </div>
                    </div>
                    <button className="btn fw-bold px-4 py-3 rounded-4 shadow-sm text-white d-flex align-items-center gap-2" style={{ backgroundColor: '#0b408b' }}>
                        <i className="bi bi-magic"></i> Affecter Auto
                    </button>
                </div>

                {/* Main Content Area */}
                <div className="row flex-grow-1 animate-in-2">
                    {/* Left Column - File d'attente */}
                    <div className="col-md-4 d-flex flex-column gap-3">
                        <div className="d-flex justify-content-between align-items-center bg-white p-3 rounded-4 shadow-sm">
                            <h6 className="fw-bolder mb-0 text-uppercase text-dark" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}><i className="bi bi-list-task me-2 text-primary"></i>FILE D'ATTENTE</h6>
                            <span className="badge text-muted fw-bold p-1 px-2 rounded-2" style={{ backgroundColor: '#f1f5f9', fontSize: '0.65rem' }}>RECENTES</span>
                        </div>
                        
                        <div className="d-flex flex-column gap-3 queue-scroll pe-2" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                            {studentsQueue.map(student => {
                                const isSelected = selectedStudent && selectedStudent.id === student.id;
                                const isPmr = student.type === 'PRIORITAIRE PMR';
                                return (
                                    <div 
                                        key={student.id} 
                                        className="card border-0 rounded-4 p-3 hover-lift" 
                                        style={{ 
                                            cursor: 'pointer', 
                                            borderLeft: isSelected ? (isPmr ? '4px solid #ef4444' : '4px solid #0b408b') : '4px solid transparent',
                                            boxShadow: isSelected ? '0 10px 25px -5px rgba(11, 64, 139, 0.15)' : '0 1px 3px rgba(0,0,0,0.05)',
                                            transform: isSelected ? 'translateX(4px)' : 'none',
                                            backgroundColor: '#fff' 
                                        }}
                                        onClick={() => setSelectedStudent(student)}
                                    >
                                        <div className="d-flex align-items-center gap-3 mb-3">
                                            <img src={student.avatar} alt="avatar" className="rounded-3" style={{ width: '45px', height: '45px', objectFit: 'cover' }} />
                                            <div>
                                                <div className="fw-bold text-dark" style={{ fontSize: '0.95rem' }}>{student.name}</div>
                                                <div className="text-muted" style={{ fontSize: '0.75rem' }}>{student.school}</div>
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center mt-2">
                                            <span className={`fw-bold px-2 py-1 rounded-pill ${isPmr ? 'pmr-pulse' : ''}`} style={{ fontSize: '0.6rem', letterSpacing: '0.5px', backgroundColor: isPmr ? '#fee2e2' : '#eff6ff', color: isPmr ? '#dc2626' : '#2563eb' }}>
                                                {student.type}
                                            </span>
                                            <span className="text-muted fw-semibold" style={{ fontSize: '0.7rem' }}>Dossier {student.dossier}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <button className="btn btn-white bg-white border border-light shadow-sm text-dark fw-bold rounded-4 py-3 mt-2 w-100" style={{ fontSize: '0.85rem' }}>
                            Voir toute la liste (138+)
                        </button>
                    </div>

                    {/* Right Column - Room Grid */}
                    <div className="col-md-8 ps-md-5">
                        {/* Bloc Tabs */}
                        <div className="d-flex gap-2 mb-4">
                            {['Bloc A', 'Bloc B', 'Bloc C'].map(bloc => (
                                <button 
                                    key={bloc} 
                                    className={`btn fw-bold rounded-pill px-4 ${activeBloc === bloc ? 'text-white' : 'text-muted'}`} 
                                    style={{ backgroundColor: activeBloc === bloc ? '#0b408b' : 'transparent', fontSize: '0.85rem' }}
                                    onClick={() => setActiveBloc(bloc)}
                                >
                                    {bloc}
                                </button>
                            ))}
                        </div>

                        {/* Floors */}
                        {floors.map((floor, idx) => (
                            <div key={idx} className="mb-5">
                                <div className="d-flex justify-content-between align-items-center mb-4 mt-2">
                                    <h5 className="fw-bolder mb-0" style={{ color: '#0b408b', letterSpacing: '0.5px' }}>{floor.name}</h5>
                                    <div className="d-flex align-items-center w-100 ms-4">
                                        <hr className="flex-grow-1 m-0 opacity-25" />
                                        <span className="text-muted fw-bold ms-3 text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>{floor.freeRooms} CHAMBRES LIBRES</span>
                                    </div>
                                </div>

                                <div className="row g-3">
                                    {floor.rooms.map((room, iRoom) => (
                                        <div key={room.id} className="col-md-3" style={{ animation: `slideUpFade 0.4s ease-out ${0.1 * iRoom}s both` }}>
                                            <div className="card rounded-4 p-4 position-relative overflow-hidden bg-white h-100 room-card d-flex flex-column" style={{ cursor: 'pointer', border: room.isPmr ? '1px solid #fca5a5' : '1px solid #f1f5f9', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', minHeight: '170px' }}>
                                                {room.isPmr && <i className="bi bi-wheelchair position-absolute" style={{ fontSize: '100px', right: '-15px', bottom: '-20px', color: '#fee2e2', opacity: 0.5 }}></i>}
                                                <div className="d-flex align-items-center justify-content-between mb-4 position-relative z-1">
                                                    <div className="fs-3 fw-bolder text-dark" style={{ lineHeight: 1, letterSpacing: '-0.5px' }}>{room.id}</div>
                                                    <span className="fw-bold px-2 py-1 rounded" style={{ fontSize: '0.6rem', letterSpacing: '0.5px', backgroundColor: room.isPmr ? '#fee2e2' : '#f1f5f9', color: room.isPmr ? '#dc2626' : '#64748b' }}>{room.type}</span>
                                                </div>
                                                
                                                <div className="mt-auto position-relative z-1">
                                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                                        <span className="text-muted fw-bold" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>DISPONIBILITÉ</span>
                                                        <span className="fw-bolder text-dark" style={{ fontSize: '0.85rem' }}>{room.dispo} <span className="text-muted fw-semibold" style={{ fontSize: '0.75rem' }}>/ {room.total} Lits</span></span>
                                                    </div>
                                                    <div className="d-flex gap-2">
                                                        {[...Array(room.total)].map((_, i) => (
                                                            <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: i < (room.total - room.dispo) ? '#0b408b' : '#e2e8f0' }}></div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Floating Bar */}
            {selectedStudent && (
                <div className="position-fixed bottom-0 start-0 w-100 d-flex justify-content-center pb-4" style={{ zIndex: 1050, pointerEvents: 'none' }}>
                    <div className="bg-white rounded-pill shadow-lg p-2 d-flex align-items-center justify-content-between" style={{ width: '800px', pointerEvents: 'auto', border: '1px solid #f1f5f9' }}>
                        <div className="d-flex align-items-center gap-3 ps-3">
                            <div className="position-relative">
                                <img src={selectedStudent.avatar} alt="avatar" className="rounded-circle" style={{ width: '40px', height: '40px' }} />
                                <span className="position-absolute bottom-0 start-100 translate-middle bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '18px', height: '18px', fontSize: '0.55rem', border: '2px solid white' }}>+1</span>
                            </div>
                            <div style={{ lineHeight: '1.2' }}>
                                <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>{selectedStudent.name} + 1 dossier</div>
                                <div className="text-muted fw-semibold" style={{ fontSize: '0.8rem' }}>Affectation suggérée : <span style={{ color: selectedStudent.type.includes('PMR') ? '#dc2626' : '#0b408b' }}>Chambre {selectedStudent.suggestedRoom || '101'}</span></div>
                            </div>
                        </div>
                        <div className="d-flex align-items-center gap-2 pe-1">
                            <button className="btn fw-bold text-dark px-4 rounded-pill" onClick={() => setSelectedStudent(null)} style={{ fontSize: '0.9rem' }}>Annuler</button>
                            <button className="btn fw-bold text-white px-4 py-2 rounded-pill d-flex align-items-center gap-2 shadow-sm" style={{ backgroundColor: '#0b408b', fontSize: '0.9rem' }}>
                                <i className="bi bi-check-circle"></i> Confirmer l'Affectation
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AffectationsPage;
