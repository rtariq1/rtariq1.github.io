import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, NavLink, Navigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.js';
import Home from './pages/Home.jsx';
import Info from './pages/Info.jsx';
import Contact from './pages/Contact.jsx';
import Explore from './pages/Explore.jsx';
import Login from './pages/Login.jsx';

function Navigation() {
    const links = [['/','Home'],['/explore','Explore'],['/info','Soccer Info'],['/contact','Contact'],['/login','Login / Sign Up']];
    return <header className="site-header"><nav className="navbar" aria-label="Main navigation">
        <Link className="logo" to="/">European Soccer Explorer</Link>
        <ul className="nav-links">{links.map(([path,label]) => <li key={path}><NavLink end to={path}>{label}</NavLink></li>)}</ul>
    </nav></header>;
}
function Footer() {
    return <footer className="site-footer"><p>© 2026 Rehan Tariq | European Soccer Club Explorer</p></footer>;
}
function ProtectedRoute({user, ready, children}) {
    if (!ready) return <main><p className="loading-message" role="status">Checking login status...</p></main>;
    return user ? children : <Navigate to="/login" replace />;
}
export default function App() {
    const [user,setUser] = useState(null);
    const [ready,setReady] = useState(false);
    const location = useLocation();
    useEffect(() => onAuthStateChanged(auth, current => { setUser(current); setReady(true); }), []);
    useEffect(() => { window.scrollTo(0,0); }, [location.pathname]);
    return <><Navigation /><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login user={user} ready={ready} />} />
        <Route path="/explore" element={<ProtectedRoute user={user} ready={ready}><Explore /></ProtectedRoute>} />
        <Route path="/info" element={<ProtectedRoute user={user} ready={ready}><Info /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute user={user} ready={ready}><Contact /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes><Footer /></>;
}
