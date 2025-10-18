import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Link - Link is now used inside Layout.js
import Layout from './components/Layout'; // <--- IMPORT THE NEW LAYOUT
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import PostDetails from './components/PostDetails'; 
import './App.css'; 

function App() {
    return (
        <Router>
            <Routes>
                {/* 1. ROUTES THAT INCLUDE THE HEADER (HOME, DETAILS) */}
                {/* The Layout element renders the header and <Outlet> */}
                <Route path="/" element={<Layout />}>
                    <Route index element={<PostList />} /> {/* Renders PostList at '/' */}
                    <Route path="posts/:id" element={<PostDetails />} />
                </Route>

                {/* 2. ROUTE THAT IS FULL-SCREEN (POST FORM) */}
                {/* This route completely bypasses the Layout/header */}
                <Route path="/create" element={<PostForm />} /> 
            </Routes>
        </Router>
    );
}

export default App;