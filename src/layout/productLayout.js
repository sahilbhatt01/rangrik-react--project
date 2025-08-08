import Footer from '../footer.js';
import Header from '../header.js';
import { Outlet } from 'react-router-dom';

export default function ProductLayout(props) {

    return <>
        <Header />
        <Outlet />
        <Footer />
    </>
}