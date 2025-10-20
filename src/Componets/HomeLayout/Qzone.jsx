import React from 'react';
import swiming from '../../assets/swimming.png';
import classImg from '../../assets/class.png';
import playground from '../../assets/playground.png';

const Qzone = () => {
  return (
    <div className="bg-base-200 rounded-md p-3">
      <h1 className="text-xl font-bold">Q-zone</h1>
      <div>
        <img src={swiming} alt="" />
        <img src={classImg} alt="" />
        <img src={playground} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
