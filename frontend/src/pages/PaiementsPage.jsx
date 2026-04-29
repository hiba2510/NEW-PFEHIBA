import React, { useState } from 'react';

const PaiementsPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;

    const allTransactions = [
        // Page 1
        { id: 1, residentName: 'Amel Ben Ali', room: '204B', avatar: 'https://ui-avatars.com/api/?name=Amel+Ben+Ali&background=e2e8f0&color=475569', type: 'SEMESTRE 1', montant: '72,500 DT', date: '14 Sept 2026', statut: 'Payé' },
        { id: 2, residentName: 'Leila Mansour', room: '102A', avatar: 'https://ui-avatars.com/api/?name=Leila+Mansour&background=e2e8f0&color=475569', type: 'SEMESTRE 2', montant: '50,500 DT', date: '12 Fév 2026', statut: 'En attente' },
        { id: 3, residentName: 'Sarra Hammami', room: '301C', avatar: 'https://ui-avatars.com/api/?name=Sarra+Hammami&background=e2e8f0&color=475569', type: 'SEMESTRE 1', montant: '72,500 DT', date: '08 Sept 2026', statut: 'Payé' },
        { id: 4, residentName: 'Meriem Trabelsi', room: '105D', avatar: 'https://ui-avatars.com/api/?name=Meriem+Trabelsi&background=e2e8f0&color=475569', type: 'SEMESTRE 2', montant: '50,500 DT', date: '01 Fév 2026', statut: 'En retard' },
        // Page 2
        { id: 5, residentName: 'Fatma Gharbi', room: '201A', avatar: 'https://ui-avatars.com/api/?name=Fatma+Gharbi&background=e2e8f0&color=475569', type: 'SEMESTRE 1', montant: '72,500 DT', date: '01 Sept 2026', statut: 'Payé' },
        { id: 6, residentName: 'Nour Hachicha', room: '105A', avatar: 'https://ui-avatars.com/api/?name=Nour+Hachicha&background=e2e8f0&color=475569', type: 'SEMESTRE 1', montant: '72,500 DT', date: '05 Sept 2026', statut: 'Payé' },
        { id: 7, residentName: 'Yasmine Kharrat', room: '107A', avatar: 'https://ui-avatars.com/api/?name=Yasmine+Kharrat&background=e2e8f0&color=475569', type: 'SEMESTRE 2', montant: '50,500 DT', date: '15 Fév 2026', statut: 'En attente' },
        { id: 8, residentName: 'Aicha Tounsi', room: 'B103', avatar: 'https://ui-avatars.com/api/?name=Aicha+Tounsi&background=e2e8f0&color=475569', type: 'SEMESTRE 1', montant: '72,500 DT', date: '10 Sept 2026', statut: 'Payé' },
        // Page 3
        { id: 9, residentName: 'Mariem Frikha', room: 'B105', avatar: 'https://ui-avatars.com/api/?name=Mariem+Frikha&background=e2e8f0&color=475569', type: 'SEMESTRE 2', montant: '50,500 DT', date: '20 Fév 2026', statut: 'En retard' },
        { id: 10, residentName: 'Lilia Ben Ali', room: 'B202', avatar: 'https://ui-avatars.com/api/?name=Lilia+Ben+Ali&background=e2e8f0&color=475569', type: 'SEMESTRE 1', montant: '72,500 DT', date: '02 Sept 2026', statut: 'En attente' },
    ];

    const filteredTransactions = allTransactions.filter(t => t.residentName.toLowerCase().includes(searchQuery.toLowerCase()));
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
    const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Reset to page 1 when search changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const getStatusStyle = (status) => {
        switch(status) {
            case 'Payé': return { bg: '#eff6ff', text: '#1e40af', dot: '#3b82f6' };
            case 'En attente': return { bg: '#ffedd5', text: '#c2410c', dot: '#f97316' };
            case 'En retard': return { bg: '#fee2e2', text: '#b91c1c', dot: '#ef4444' };
            default: return { bg: '#f1f5f9', text: '#475569', dot: '#94a3b8' };
        }
    };

    return (
        <div className="flex-grow-1 d-flex flex-column" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
            {/* Topbar */}
            <header className="topbar bg-white px-4 py-3 d-flex justify-content-between align-items-center shadow-sm">
                <h5 className="mb-0 fw-bold" style={{ color: '#0b408b', fontSize: '1.25rem' }}>Gestion des Paiements</h5>
                <div className="d-flex align-items-center gap-4">
                    <div className="search-container position-relative">
                        <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                        <input type="text" className="form-control rounded-pill border-0 bg-light ps-5 fw-bold" placeholder="Rechercher une transaction..." style={{ width: '300px', fontSize: '0.85rem' }} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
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

            <div className="p-4 flex-grow-1">
                {/* Cards Row */}
                <div className="row mb-5 g-4">
                    {/* Semestre 1 */}
                    <div className="col-md-6">
                        <div className="card border-0 rounded-4 shadow-sm h-100 position-relative overflow-hidden bg-white p-4">
                            <i className="bi bi-calendar3 position-absolute" style={{ fontSize: '150px', right: '-10px', bottom: '-20px', opacity: 0.03, color: '#000' }}></i>
                            <div className="text-uppercase fw-bold text-muted mb-3" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>
                                SEMESTRE 1 — SEPTEMBRE 2026
                            </div>
                            <div className="d-flex align-items-end gap-2 mb-4">
                                <h1 className="display-4 fw-bolder mb-0 text-dark">72,5</h1>
                                <span className="fs-4 fw-bold text-muted mb-2">DT</span>
                            </div>
                            <div className="d-flex align-items-center gap-2 fw-semibold text-muted" style={{ fontSize: '0.9rem' }}>
                                <i className="bi bi-check-circle text-muted"></i> Accès standard 1er semestre
                            </div>
                        </div>
                    </div>

                    {/* Semestre 2 */}
                    <div className="col-md-6">
                        <div className="card border-0 rounded-4 shadow-sm h-100 position-relative overflow-hidden p-4" style={{ backgroundColor: '#0b2059', color: 'white' }}>
                            <div className="position-absolute d-flex align-items-center justify-content-center" style={{ right: '20px', top: '20px', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.65rem', fontWeight: 'bold' }}>
                                OPTION 2
                            </div>
                            <i className="bi bi-calendar-event position-absolute" style={{ fontSize: '150px', right: '10px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, color: '#fff' }}></i>
                            
                            <div className="text-uppercase fw-bold mb-3" style={{ letterSpacing: '1px', fontSize: '0.85rem', opacity: 0.9 }}>
                                SEMESTRE 2 — FÉVRIER 2026
                            </div>
                            <div className="d-flex align-items-end gap-2 mb-4">
                                <h1 className="display-4 fw-bolder mb-0 text-white">50,5</h1>
                                <span className="fs-4 fw-bold mb-2" style={{ opacity: 0.8 }}>DT</span>
                            </div>
                            <div className="d-flex align-items-center gap-2 fw-semibold" style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                                <i className="bi bi-check-circle-fill" style={{ color: '#93c5fd' }}></i> Accès standard 2ème semestre
                            </div>
                        </div>
                    </div>
                </div>

                {/* Transactions Table Section */}
                <div className="card border-0 rounded-4 shadow-sm bg-white p-4 mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h5 className="fw-bold mb-1 text-dark">Transactions Récentes</h5>
                            <div className="text-muted" style={{ fontSize: '0.85rem' }}>Dernières activités de paiement des résidentes</div>
                        </div>
                        <button className="btn btn-light fw-bold text-dark border d-flex align-items-center gap-2 rounded-3 px-4 py-2" style={{ fontSize: '0.85rem' }}>
                            <i className="bi bi-filter"></i> Filtrer
                        </button>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-borderless align-middle mb-0">
                            <thead>
                                <tr className="text-uppercase text-muted" style={{ fontSize: '0.75rem', letterSpacing: '1px', borderBottom: '1px solid #f1f5f9' }}>
                                    <th className="fw-bold pb-3 px-0">RÉSIDENTE</th>
                                    <th className="fw-bold pb-3">TYPE</th>
                                    <th className="fw-bold pb-3">MONTANT</th>
                                    <th className="fw-bold pb-3">DATE</th>
                                    <th className="fw-bold pb-3">STATUT</th>
                                    <th className="fw-bold pb-3 text-end px-0">ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedTransactions.map((t, index) => {
                                    const style = getStatusStyle(t.statut);
                                    return (
                                        <tr key={t.id} style={{ borderBottom: index !== paginatedTransactions.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                                            <td className="py-3 px-0">
                                                <div className="d-flex align-items-center gap-3">
                                                    <img src={t.avatar} alt="avatar" className="rounded-circle" style={{ width: '38px', height: '38px' }} />
                                                    <div>
                                                        <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>{t.residentName}</div>
                                                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>Chambre {t.room}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="fw-bold px-2 py-1 rounded" style={{ backgroundColor: '#e0e7ff', color: '#3730a3', fontSize: '0.65rem', letterSpacing: '0.5px' }}>
                                                    {t.type}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>{t.montant}</div>
                                            </td>
                                            <td>
                                                <div className="text-muted" style={{ fontSize: '0.85rem' }}>{t.date}</div>
                                            </td>
                                            <td>
                                                <span className="fw-bold px-3 py-1 rounded-pill d-inline-flex align-items-center gap-2" style={{ backgroundColor: style.bg, color: style.text, fontSize: '0.75rem' }}>
                                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: style.dot }}></span>
                                                    {t.statut}
                                                </span>
                                            </td>
                                            <td className="text-end px-0">
                                                <button className="btn btn-sm btn-light border text-muted" style={{ width: '32px', height: '32px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                                                    <i className="bi bi-receipt"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                {/* Pagination */}
                <div className="d-flex justify-content-between align-items-center text-muted" style={{ fontSize: '0.85rem' }}>
                    <div>Affichage de {paginatedTransactions.length} sur {filteredTransactions.length} résultats</div>
                    {totalPages > 1 && (
                        <div className="d-flex gap-1">
                            <button 
                                className="btn btn-sm btn-light border d-flex align-items-center justify-content-center" 
                                style={{ width: '30px', height: '30px' }}
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                            >
                                <i className="bi bi-chevron-left"></i>
                            </button>
                            
                            {[...Array(totalPages)].map((_, i) => (
                                <button 
                                    key={i + 1}
                                    className={`btn btn-sm border d-flex align-items-center justify-content-center fw-bold ${currentPage === i + 1 ? 'text-white border-0' : 'btn-light bg-white'}`}
                                    style={{ width: '30px', height: '30px', backgroundColor: currentPage === i + 1 ? '#0b408b' : '' }}
                                    onClick={() => setCurrentPage(i + 1)}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button 
                                className="btn btn-sm btn-light border d-flex align-items-center justify-content-center" 
                                style={{ width: '30px', height: '30px' }}
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                            >
                                <i className="bi bi-chevron-right"></i>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PaiementsPage;
