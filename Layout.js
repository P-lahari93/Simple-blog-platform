// client/src/components/Layout.js

import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import ScrollToTop from '../ScrollToTop'; // Assuming you kept the ScrollToTop fix

function Layout() {
    return (
        <div className="App">
            <ScrollToTop /> {/* Reset scroll position on navigation */}
            
            {/* THIS IS THE HEADER/NAV BAR */}
            <header className="App-header">
                <Link to="/" className="App-title">Simple Blog 📝</Link>
                <Link to="/create" className="App-link">Create New Post</Link>
            </header>

            {/* The <Outlet> renders the nested route content (PostList or PostDetails) */}
            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;