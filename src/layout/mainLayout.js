import React from 'react';
import Footer from '../footer.js';
import Header from '../header.js';
import { Outlet } from 'react-router-dom';

export default function MainLayout(props) {

    return <>
        <Header />
        <Outlet />
        <Footer />
    </>
}