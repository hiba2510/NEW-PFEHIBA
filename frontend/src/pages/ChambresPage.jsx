import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ChambresPage = () => {
    const navigate = useNavigate();
    const [activeBloc, setActiveBloc] = useState('A');
    const [activeType, setActiveType] = useState('Tous');
    const [searchQuery, setSearchQuery] = useState('');

    const chambresData = [
        // BLOC A - ETAGE 1
        { id: '101', bloc: 'A', etage: 1, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Amira Mansour'], contrat: 'Juil 2024', paiement: 'À jour' },
        { id: '102', bloc: 'A', etage: 1, type: 'DOUBLE', statut: 'LIBRE' },
        { id: '103', bloc: 'A', etage: 1, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Meriem Ben Salem'], contrat: 'Août 2024', paiement: 'Impayé : 1 mois', alert: true },
        { id: '104', bloc: 'A', etage: 1, type: 'TRIPLE', statut: 'MAINTENANCE', maintenance: { titre: 'Réparation', sousTitre: 'Climatisation', debut: '12/10/2023', tech: 'Foued T.' } },
        { id: '105', bloc: 'A', etage: 1, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Nour Hachicha'], contrat: 'Sept 2024', paiement: 'À jour', isPMR: true },
        { id: '106', bloc: 'A', etage: 1, type: 'DOUBLE', statut: 'OCCUPÉE', occupants: ['Ines Mzali', 'Salma Rekik'], contrat: 'Juin 2024', paiement: 'À jour' },
        { id: '107', bloc: 'A', etage: 1, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Yasmine Kharrat'], contrat: 'Dec 2024', paiement: 'À jour' },

        // BLOC A - ETAGE 2
        { id: '201', bloc: 'A', etage: 2, type: 'DOUBLE', statut: 'OCCUPÉE', occupants: ['Fatma Gharbi', 'Leila Trabelsi'], contrat: 'Sept 2024', paiement: 'À jour', warning: 'Alerte Bruit Répétée' },
        { id: '202', bloc: 'A', etage: 2, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Sarra Dridi'], contrat: 'Juin 2024', paiement: 'À jour', specialReq: 'Demande de transfert' },
        { id: '203', bloc: 'A', etage: 2, type: 'TRIPLE', statut: 'OCCUPÉE', occupants: ['Asma', 'Rym', 'Safa'], contrat: 'Aout 2024', paiement: 'Impayé : 2 mois', alert: true },
        { id: '204', bloc: 'A', etage: 2, type: 'DOUBLE', statut: 'LIBRE' },
        { id: '205', bloc: 'A', etage: 2, type: 'DOUBLE', statut: 'MAINTENANCE', maintenance: { titre: 'Peinture', sousTitre: 'Rénovation', debut: 'Aujourd\'hui', tech: 'Equipe B' } },
        { id: '206', bloc: 'A', etage: 2, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Nawel Mbarek'], contrat: 'Juin 2025', paiement: 'À jour', note: 'Absence Prolongée' },

        // BLOC A - ETAGE 3
        { id: '301', bloc: 'A', etage: 3, type: 'SIMPLE', statut: 'LIBRE' },
        { id: '302', bloc: 'A', etage: 3, type: 'DOUBLE', statut: 'OCCUPÉE', occupants: ['Samia', 'Hiba'], contrat: 'Juil 2024', paiement: 'À jour' },
        
        // BLOC B - ETAGE 1
        { id: 'B101', bloc: 'B', etage: 1, type: 'SIMPLE', statut: 'LIBRE' },
        { id: 'B102', bloc: 'B', etage: 1, type: 'DOUBLE', statut: 'LIBRE' },
        { id: 'B103', bloc: 'B', etage: 1, type: 'DOUBLE', statut: 'OCCUPÉE', occupants: ['Aicha Tounsi'], contrat: 'Juin 2024', paiement: 'À jour', note: '1 place disponible' },
        { id: 'B104', bloc: 'B', etage: 1, type: 'TRIPLE', statut: 'MAINTENANCE', maintenance: { titre: 'Plomberie', sousTitre: 'Fuite d\'eau', debut: 'Aujourd\'hui', tech: 'Sami' } },
        { id: 'B105', bloc: 'B', etage: 1, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Mariem Frikha'], contrat: 'Sept 2024', paiement: 'À jour', isPMR: true },
        { id: 'B106', bloc: 'B', etage: 1, type: 'TRIPLE', statut: 'OCCUPÉE', occupants: ['Ghada', 'Nermine', 'Eya'], contrat: 'Oct 2024', paiement: 'À jour' },

        // BLOC B - ETAGE 2
        { id: 'B201', bloc: 'B', etage: 2, type: 'DOUBLE', statut: 'OCCUPÉE', occupants: ['Sonia', 'Nadia'], contrat: 'Nov 2024', paiement: 'À jour' },
        { id: 'B202', bloc: 'B', etage: 2, type: 'SIMPLE', statut: 'OCCUPÉE', occupants: ['Lilia Ben Ali'], contrat: 'Juin 2024', paiement: 'Impayé : 1 mois', alert: true },
        { id: 'B203', bloc: 'B', etage: 2, type: 'DOUBLE', statut: 'LIBRE' },
        { id: 'B204', bloc: 'B', etage: 2, type: 'SIMPLE', statut: 'LIBRE' },
    ];

    // Calculate stats
    const totalChambres = chambresData.length;
    const libres = chambresData.filter(c => c.statut === 'LIBRE' || c.note).length; // simple approximation
    const occupees = chambresData.filter(c => c.statut === 'OCCUPÉE').length;
    const maintenance = chambresData.filter(c => c.statut === 'MAINTENANCE').length;
    const occupationRate = Math.round((occupees / totalChambres) * 100) || 0;

    // Filter logic
    const filteredChambres = chambresData.filter(c => {
        const matchBloc = c.bloc === activeBloc;
        const matchType = activeType === 'Tous' || c.type === activeType.toUpperCase() || (c.isPMR && activeType === 'PMR');
        const searchLower = searchQuery.toLowerCase();
        const matchSearch = c.id.toLowerCase().includes(searchLower) || 
                            (c.occupants && c.occupants.some(o => o.toLowerCase().includes(searchLower)));
        return matchBloc && matchType && matchSearch;
    });

    // Group by etage
    const groupedByEtage = filteredChambres.reduce((acc, chambre) => {
        if (!acc[chambre.etage]) acc[chambre.etage] = [];
        acc[chambre.etage].push(chambre);
        return acc;
    }, {});

    // Render helper for single room card
    const renderRoomCard = (room) => {
        if (room.statut === 'OCCUPÉE') {
            return (
                <div key={room.id} className="bg-white rounded-4 shadow-sm p-4 d-flex flex-column position-relative" style={{minHeight: '220px', border: room.isPMR ? '2px solid #3b82f6' : 'none'}}>
                    {room.isPMR && (
                        <div className="position-absolute" style={{top: '-10px', right: '-10px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.2)'}}>
                            <i className="bi bi-wheelchair"></i>
                        </div>
                    )}
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-uppercase" style={{fontSize: '0.7rem', fontWeight: 800, letterSpacing: '1px', color: room.isPMR ? '#3b82f6' : '#6c757d'}}>{room.type} • {room.id} {room.isPMR && '(PMR)'}</span>
                        <span className="text-white text-uppercase" style={{backgroundColor: '#0b408b', fontSize: '0.7rem', fontWeight: 800, padding: '4px 10px', borderRadius: '50px', letterSpacing: '0.5px'}}>OCCUPÉE</span>
                    </div>
                    {room.occupants.map((occ, idx) => (
                        <h5 key={idx} className={`fw-bold text-dark ${idx === room.occupants.length -1 ? 'mb-3' : 'mb-1'}`}>{occ}</h5>
                    ))}
                    {room.note && (
                        <div className="p-2 bg-light rounded mb-2 fw-bold" style={{fontSize: '0.75rem', color: '#10b981'}}>
                            <i className="bi bi-info-circle me-1"></i> {room.note}
                        </div>
                    )}
                    {room.warning && (
                        <div className="p-2 mb-2 fw-bold rounded" style={{fontSize: '0.75rem', backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca'}}>
                            <i className="bi bi-exclamation-octagon-fill me-1"></i> {room.warning}
                        </div>
                    )}
                    {room.specialReq && (
                        <div className="p-2 mb-2 fw-bold rounded" style={{fontSize: '0.75rem', backgroundColor: '#fdf4ff', color: '#c026d3', border: '1px solid #fbcfe8'}}>
                            <i className="bi bi-envelope-paper-fill me-1"></i> {room.specialReq}
                        </div>
                    )}
                    
                    <div className="mt-auto">
                        {room.contrat && <div className="text-muted mb-1" style={{fontSize: '0.8rem'}}><i className="bi bi-calendar-check me-2"></i> Contrat : {room.contrat}</div>}
                        {room.paiement && (
                            <div className={room.alert ? "text-danger fw-bold" : "text-muted"} style={{fontSize: '0.8rem'}}>
                                <i className={room.alert ? "bi bi-exclamation-triangle me-2" : "bi bi-cash me-2"}></i> {room.alert ? `Impayé : ${room.paiement}` : `Statut : ${room.paiement}`}
                            </div>
                        )}
                    </div>
                    <div className="d-flex justify-content-between align-items-end pt-3 mt-3 border-top border-light">
                        <a href="#" className="fw-bold text-decoration-none" style={{color: '#0b408b', fontSize: '0.85rem'}}>Détails</a>
                        <i className="bi bi-three-dots-vertical text-muted" style={{cursor: 'pointer'}}></i>
                    </div>
                </div>
            );
        } else if (room.statut === 'LIBRE') {
            return (
                <div key={room.id} className="bg-white rounded-4 shadow-sm p-4 d-flex flex-column" style={{minHeight: '220px'}}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-uppercase" style={{fontSize: '0.7rem', fontWeight: 800, letterSpacing: '1px', color: '#6c757d'}}>{room.type} • {room.id}</span>
                        <span className="text-uppercase" style={{backgroundColor: '#e6f0fa', color: '#0b408b', fontSize: '0.7rem', fontWeight: 800, padding: '4px 10px', borderRadius: '50px', letterSpacing: '0.5px'}}>LIBRE</span>
                    </div>
                    <h4 className="fw-bold text-muted fst-italic mb-4 mt-2" style={{opacity: 0.5}}>Disponible</h4>
                    <div 
                        className="mb-3 fw-bold d-flex align-items-center justify-content-center" 
                        style={{border: '1px dashed #ced4da', color: '#0b408b', borderRadius: '8px', padding: '12px', cursor: 'pointer', transition: 'all 0.2s'}} 
                        onMouseOver={e => e.target.style.backgroundColor='#f8f9fa'} 
                        onMouseOut={e => e.target.style.backgroundColor='transparent'}
                        onClick={() => navigate('/affectations')}
                    >
                        + Assigner
                    </div>
                    <div className="mt-auto d-flex justify-content-between align-items-end pt-1">
                        <a href="#" className="fw-bold text-decoration-none" style={{color: '#0b408b', fontSize: '0.85rem'}}>Gérer</a>
                        <i className="bi bi-three-dots-vertical text-muted" style={{cursor: 'pointer'}}></i>
                    </div>
                </div>
            );
        } else if (room.statut === 'MAINTENANCE') {
            return (
                <div key={room.id} className="bg-white rounded-4 shadow-sm p-4 d-flex flex-column" style={{minHeight: '220px'}}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-uppercase" style={{fontSize: '0.7rem', fontWeight: 800, letterSpacing: '1px', color: '#6c757d'}}>{room.type} • {room.id}</span>
                        <span className="text-white text-uppercase" style={{backgroundColor: '#994c1e', fontSize: '0.7rem', fontWeight: 800, padding: '4px 10px', borderRadius: '50px', letterSpacing: '0.5px'}}>MAINTENANCE</span>
                    </div>
                    <h6 className="fw-bold text-dark mt-2 mb-1">{room.maintenance.titre}</h6>
                    <h6 className="fw-bold text-dark mb-3">{room.maintenance.sousTitre}</h6>
                    <div className="text-muted mb-1" style={{fontSize: '0.8rem'}}><i className="bi bi-wrench me-2"></i> Début : {room.maintenance.debut}</div>
                    <div className="text-muted" style={{fontSize: '0.8rem'}}><i className="bi bi-person-gear me-2"></i> Tech : {room.maintenance.tech}</div>
                    <div className="mt-auto d-flex justify-content-between align-items-end pt-3">
                        <a href="#" className="fw-bold text-decoration-none" style={{color: '#0b408b', fontSize: '0.85rem'}}>Historique</a>
                        <i className="bi bi-three-dots-vertical text-muted" style={{cursor: 'pointer'}}></i>
                    </div>
                </div>
            );
        }
    }

    return (
        <div className="flex-grow-1 d-flex flex-column" style={{ backgroundColor: '#f8fafc' }}>
            {/* Topbar */}
            <header className="topbar">
                <h5 className="mb-0 fw-bold text-ibn-blue text-uppercase" style={{ letterSpacing: '1px' }}>FOYER IBN JAZZAR</h5>
                <div className="d-flex align-items-center gap-4">
                    <div className="search-container">
                        <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                        <input type="text" className="search-input" placeholder="Rechercher une chambre ou étudiante..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    </div>
                    <div className="position-relative" style={{ cursor: 'pointer' }}>
                        <i className="bi bi-bell fs-5 text-muted"></i>
                        <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                    </div>
                    <i className="bi bi-gear fs-5 text-muted" style={{ cursor: 'pointer' }}></i>
                    <div className="rounded-circle bg-dark overflow-hidden" style={{ width: '35px', height: '35px' }}>
                        <img src="https://ui-avatars.com/api/?name=Admin&background=0b408b&color=fff" alt="Avatar" width="100%" height="100%" />
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="p-4 position-relative">
                    
                {/* Filters & Stats row */}
                <div className="d-flex gap-4 mb-4 flex-wrap">
                    {/* Config Card */}
                    <div className="card border-0 shadow-sm rounded-4 p-4 flex-grow-1 bg-white">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h6 className="fw-bold mb-0 text-dark">Filtres et Configuration</h6>
                            <div className="d-flex gap-2">
                                <button className="btn rounded-3 px-4 py-1 text-dark fw-semibold" style={{backgroundColor: '#e9ecef', border: 'none', fontSize: '0.9rem'}} onClick={() => { setActiveBloc('A'); setActiveType('Tous'); setSearchQuery(''); }}>Réinitialiser</button>
                            </div>
                        </div>
                        <div className="row align-items-end g-3">
                            <div className="col-md-5">
                                <label className="text-muted fw-bold mb-2" style={{fontSize: '0.7rem', letterSpacing: '1px'}}>BLOC</label>
                                <div className="d-flex" style={{border: '1px solid #0b408b', borderRadius: '6px', overflow: 'hidden'}}>
                                    <div className="py-2 px-4 fw-bold text-center flex-grow-1" 
                                        style={{backgroundColor: activeBloc === 'A' ? '#0b408b' : '#ffffff', color: activeBloc === 'A' ? '#ffffff' : '#0b408b', cursor: 'pointer', borderRight: '1px solid #0b408b', transition: '0.2s'}}
                                        onClick={() => setActiveBloc('A')}>Bloc A</div>
                                    <div className="py-2 px-4 fw-bold text-center flex-grow-1" 
                                        style={{backgroundColor: activeBloc === 'B' ? '#0b408b' : '#ffffff', color: activeBloc === 'B' ? '#ffffff' : '#0b408b', cursor: 'pointer', transition: '0.2s'}}
                                        onClick={() => setActiveBloc('B')}>Bloc B</div>
                                </div>
                            </div>
                            <div className="col-md-7">
                                <label className="text-muted fw-bold mb-2" style={{fontSize: '0.7rem', letterSpacing: '1px'}}>TYPE DE CHAMBRE</label>
                                <select className="form-select border border-secondary border-opacity-50 py-2 px-3 fw-bold shadow-none" style={{color: '#0b408b', borderRadius: '6px'}} value={activeType} onChange={(e) => setActiveType(e.target.value)}>
                                    <option value="Tous">Tous les types</option>
                                    <option value="Simple">Simple</option>
                                    <option value="Double">Double</option>
                                    <option value="Triple">Triple</option>
                                    <option value="PMR">PMR (Mobilité Réduite)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Stats Card */}
                    <div className="card shadow-sm rounded-4 text-white p-4" style={{backgroundColor: '#0b408b', minWidth: '320px', border: 'none'}}>
                        <div className="text-uppercase opacity-75 fw-bold mb-2" style={{fontSize: '0.75rem', letterSpacing: '1px'}}>OCCUPATION TOTALE (GLOBAL)</div>
                        <h1 className="fw-bold display-4 mb-3">{occupationRate}%</h1>
                        <div className="d-flex justify-content-between mt-auto">
                            <div>
                                <div className="fw-semibold" style={{fontSize: '0.75rem', opacity: 0.8}}>Libres</div>
                                <div className="fw-bold fs-5">{libres}</div>
                            </div>
                            <div>
                                <div className="fw-semibold" style={{fontSize: '0.75rem', opacity: 0.8}}>Occupées</div>
                                <div className="fw-bold fs-5">{occupees}</div>
                            </div>
                            <div>
                                <div className="fw-semibold" style={{fontSize: '0.75rem', opacity: 0.8}}>Maintenance</div>
                                <div className="fw-bold fs-5">{maintenance}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="d-flex gap-4 mb-3 fw-semibold text-muted" style={{fontSize: '0.9rem'}}>
                    <div className="d-flex align-items-center gap-2"><span style={{width:'14px', height:'14px', borderRadius:'50%', backgroundColor:'#dce4f0'}}></span> Libre</div>
                    <div className="d-flex align-items-center gap-2"><span style={{width:'14px', height:'14px', borderRadius:'50%', backgroundColor:'#0b408b'}}></span> Occupée</div>
                    <div className="d-flex align-items-center gap-2"><span style={{width:'14px', height:'14px', borderRadius:'50%', backgroundColor:'#994c1e'}}></span> En maintenance</div>
                    <div className="d-flex align-items-center gap-2"><span style={{width:'14px', height:'14px', borderRadius:'50%', backgroundColor:'#3b82f6'}}></span> PMR</div>
                </div>

                {/* Dynamic Room Grids Grouped by Floor */}
                {Object.keys(groupedByEtage).length === 0 ? (
                    <div className="text-center p-5 text-muted fw-bold">
                        <i className="bi bi-search fs-1 mb-3 d-block"></i>
                        Aucune chambre ne correspond à vos critères.
                    </div>
                ) : (
                    Object.keys(groupedByEtage).sort().map(etage => (
                        <div key={etage}>
                            {/* Divider for Floor */}
                            <div className="position-relative text-center mb-4 mt-4">
                                <hr className="text-muted opacity-25" style={{position: 'absolute', width: '100%', top: '50%', transform: 'translateY(-50%)', margin:0}} />
                                <span className="px-4 py-1 fw-bold rounded-pill shadow-sm" style={{backgroundColor: '#e6f0fa', color: '#0b408b', position: 'relative', display: 'inline-block', border: '1px solid #dce4f0'}}>
                                    Bloc {activeBloc} — Étage {etage}
                                </span>
                            </div>

                            {/* Room Grid */}
                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem'}}>
                                {groupedByEtage[etage].map(room => renderRoomCard(room))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Floating Action Button */}
            <div className="position-fixed d-flex justify-content-center align-items-center" 
                style={{bottom: '30px', right: '30px', width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#0b408b', color: 'white', boxShadow: '0 4px 12px rgba(11, 64, 139, 0.4)', cursor: 'pointer', zIndex: 1000}}>
                <i className="bi bi-plus fs-3"></i>
            </div>
        </div>
    );
};

export default ChambresPage;
