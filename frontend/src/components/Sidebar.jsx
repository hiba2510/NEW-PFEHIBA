import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { path: '/admin', icon: 'bi-grid-1x2-fill', label: 'Tableau de bord' },
        { path: '/chambres', icon: 'bi-door-closed', label: 'Chambres' },
        { path: '/paiements', icon: 'bi-cash-stack', label: 'Paiements' },
        { path: '/etudiantes', icon: 'bi-people', label: 'Étudiantes' },
        { path: '/affectations', icon: 'bi-card-checklist', label: 'Affectations' },
        { path: '/acces', icon: 'bi-shield-lock', label: 'Accès' },
    ];

    const bottomItems = [
        { path: '/calendrier', icon: 'bi-calendar-event', label: 'Calendrier' },
        { path: '/login', icon: 'bi-box-arrow-right', label: 'Déconnexion', className: 'text-danger' },
    ];

    return (
        <aside className="sidebar">
            <div className="mb-5 px-2">
                <h5 className="fw-bold mb-0 text-ibn-blue" style={{ letterSpacing: '2px', fontSize: '1.2rem' }}>DIRECTION</h5>
                <small className="text-muted text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>IBN JAZZAR</small>
            </div>

            <div className="flex-grow-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`sidebar-link ${location.pathname === item.path ? 'active' : ''} ${item.className || ''}`}
                    >
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </div>

            <div className="mt-auto pt-4 border-top border-light">
                {bottomItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`sidebar-link ${location.pathname === item.path ? 'active' : ''} ${item.className || ''}`}
                    >
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
