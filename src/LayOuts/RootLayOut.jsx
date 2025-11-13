import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Compoents/Navbar/Navbar';

const RootLayOut = () => {
    return (
        <div className='max-w-7xl mx-auto' >
            <Navbar></Navbar>
           <Outlet></Outlet>
        </div>
    );
};

export default RootLayOut;