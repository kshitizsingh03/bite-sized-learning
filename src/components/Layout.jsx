import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';


const Layout = ({ isCreatorMode }) => {
    return (
        <div className="layout">
            <main className="main-content">
                <Outlet context={{ isCreatorMode }} />
            </main>
            <Navbar />
        </div>
    );
};

export default Layout;
