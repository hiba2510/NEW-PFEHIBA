import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
    return (
        <div className="d-flex w-100 min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
            <Sidebar />
            <main className="flex-grow-1">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
