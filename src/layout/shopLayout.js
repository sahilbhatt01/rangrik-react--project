import React from 'react';
import { Outlet } from 'react-router-dom';
import ShopHead from '../pages/shopHead';
import ShopBody from '../pages/shopBody';

export default function ShopLayout(props) {
    return <>
             <ShopHead />
             <Outlet />
             <ShopBody />
           </>
}