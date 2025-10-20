import React, { useEffect, useState } from 'react';
import Header from '../Componets/Header';
import RightSite from '../Componets/HomeLayout/RightSite';
import NewsDetailsCard from '../Componets/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
const data= useLoaderData()
const {id} = useParams()
const [news, setNews] = useState({})

 useEffect(()=>{
  const newsDetails = data.find((singleNews) => singleNews.id == id)
  setNews(newsDetails)
 },[data, id])

  return (
    <div>
      <header className="py-3">
        <Header></Header>
        <main className="w-11/12 mx-auto grid grid-cols-12 py-7">
          <section className='col-span-9'>
            <h1 className='font-bold text-2xl'>News Details</h1>
            <NewsDetailsCard news={news}></NewsDetailsCard>
          </section>
          <aside className='col-span-3'>
            <RightSite></RightSite>
          </aside>
        </main>
      </header>
    </div>
  );
};

export default NewsDetails;
