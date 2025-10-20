import React from 'react';
import { Link, NavLink } from 'react-router';
import User from '../assets/user.png';

const Navbar = () => {
  return (
    <div className="w-11/12 mx-auto flex justify-between">
      <div></div>
      <div className="nav space-x-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className='flex items-center gap-3'>
        <img src={User} alt="" />
        <Link to='/auth/login' className="btn btn-primary bg-accent text-xl px-4 font-semibold">Log In</Link>
      </div>
    </div>
  );
};

export default Navbar;
