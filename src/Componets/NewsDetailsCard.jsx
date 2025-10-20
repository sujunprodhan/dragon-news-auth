import React from 'react';

const NewsDetailsCard = ({news}) => {
  console.log(news);
  
  return (
    <div className='border border-gray-200 p-2 rounded-md'>
      <img className='rounded-md' src={news.thumbnail_url} alt="" />
      <h1 className='text-xl font-semibold py-5'>{news.title}</h1>
      <p>{news.details}</p>
      <button className='bg-secondary text-base-100 px-4 py-1 rounded-sm mt-3'>All News category</button>
    </div>
  );
};

export default NewsDetailsCard;