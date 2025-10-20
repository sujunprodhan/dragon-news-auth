import React, { useState } from 'react';
import { CiShare2, CiBookmark } from 'react-icons/ci';
import { IoEyeOutline } from "react-icons/io5";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa"; // full, half, empty stars
import { Link } from 'react-router';

const Newscard = ({ news }) => {
  // const [readMore, setReadMore] = useState(false);

  const shortText = news.details.slice(0, 400);
  const rating = news?.rating?.number || 0;

  // Function to render stars
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400" />);
    }



    return stars;
  };
const updateDate = new Date(news.author.published_date).toLocaleDateString()
  return (
    <div className="mx-5 mb-6">
      {/* Author Section */}
      <div className="bg-base-200 flex justify-between gap-2 p-3 rounded-md mx-5 items-center">
        <div className="flex gap-3 items-center">
          <figure>
            <img className="rounded-full w-[50px] h-[50px]" src={news.author.img} alt="" />
          </figure>
          <div>
            <h2 className="font-semibold">{news.author.name}</h2>
            <p className="text-sm text-gray-500">{updateDate}</p>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <CiShare2 size={22} />
          <CiBookmark size={22} />
        </div>
      </div>

      {/* News Content */}
      <div className="p-3">
        <h1 className="text-lg md:text-xl font-bold mt-3 mb-2">{news.title}</h1>
        <img className="w-full rounded-md" src={news.image_url} alt="" />
        {/* <p className="mt-3 text-gray-700 text-sm md:text-base">
          {/* {readMore ? news.details : shortText + "..."} */}
          {/* <button
            onClick={() => setReadMore(!readMore)}
            className="text-yellow-400 ml-2 hover:underline"
          >
            {readMore ? "See Less" : "Read More"}
          </button> */}
        {/* </p> */}
        <p>{shortText}..<Link to={`/newsdetails/${news.id}`} className='text-yellow-400 font-semibold'>Read more</Link> </p>
      </div>

      {/* Footer Section */}
      <div className="flex justify-between mt-5 p-3 items-center border-t border-gray-200">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex text-yellow-400 text-lg">
            {renderStars()}
          </div>
          <span className="text-gray-700 text-base font-medium">{rating.toFixed(1)}</span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-1 text-gray-600">
          <IoEyeOutline size={20} />
          <span>{news.total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default Newscard;
