import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Componets/Header';
import LatestNews from '../Componets/LatestNews';
import Navbar from '../Componets/Navber';
import LeftSite from '../Componets/HomeLayout/LeftSite';
import RightSite from '../Componets/HomeLayout/RightSite';


const HomeLayout = () => {
  return (
    <div>
      <header>
        <Header></Header>
        <section className='w-11/12 mx-auto my-5'>
          <LatestNews></LatestNews>
          </section>
          <nav>
            <Navbar></Navbar>
          </nav>
      </header>
      <main className='w-11/12 mx-auto my-3 grid grid-cols-12'>
        <aside className='col-span-2 sticky top-0 h-fit'>
          <LeftSite></LeftSite>
        </aside>
        <section className='main col-span-8'>
          <Outlet></Outlet>
        </section>
        <aside className='col-span-2 sticky top-0 h-fit'>
          <RightSite></RightSite>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;