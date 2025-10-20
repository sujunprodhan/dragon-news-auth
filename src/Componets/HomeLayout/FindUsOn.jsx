import React from 'react';
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { TiSocialTwitterCircular } from "react-icons/ti";
import { FaInstagramSquare } from "react-icons/fa";

const FindUsOn = () => {
  return (
    <div>
      <h1 className="text-xl font-bold">Find Us On</h1>
      <div>
        <div className="join join-vertical space-y-3 w-full mt-5 justify-center">
          <button className="btn join-item bg-base-100 justify-start "><FaFacebook size={24}/>Facebook</button>
          <button className="btn join-item bg-base-100 justify-start "><FaTwitter size={24} />Twiter</button>
          <button className="btn join-item bg-base-100 justify-start "><FaInstagramSquare size={24}/>Instagrm</button>
        </div>
      </div>
    </div>
  );
};

export default FindUsOn;
