import React, { use } from 'react';
import { Link, Links, NavLink } from 'react-router';
import { AuthContext } from '../../AuthContext/AuthContext';

const Navbar = () => {
  //receive data from authProvider:
  const {user,logOut} = use(AuthContext); 
  //signout function:
  const handlerSignOut =() =>{
    logOut()
      .then(() => {
        alert("User Logged Out Successfully");
        // navigate("/", { replace: true });
        // window.history.replaceState({}, document.title);
      })
      .catch((error) => {
        // const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage);
      });
  }
    const links =
    <>
    <li><NavLink to={'/'}>Home</NavLink></li>
    <li><NavLink to={'/allProducts'}>All Products</NavLink></li>
    <li><NavLink to={'/register'}>Register</NavLink></li>

    {/* making ternary condition */}
    {user && <> <li><NavLink to={'/myProducts'}>My Products</NavLink></li>
    <li><NavLink to={'/myBids'}>My Bids</NavLink></li></>}
   
    </>
    
    return (
       <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Smart <span >Deals</span></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>
  <div className="navbar-end">
    {/* making ternary condition for button */}
    {user ? <a onClick={handlerSignOut} className="btn">SignOut</a> : <Link to={'/register'}>Login</Link>}
    
  </div>
</div>
    );
};

export default Navbar;