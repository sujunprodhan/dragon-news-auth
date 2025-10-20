import React from 'react';
import SociallogIn from '../../Layout/SociallogIn';
import FindUsOn from './FindUsOn';
import Qzone from './Qzone';

const RightSite = () => {
  return (
    <div className='space-y-7'>
      <SociallogIn></SociallogIn>
      <FindUsOn></FindUsOn>
      <Qzone></Qzone>
    </div>
  );
};

export default RightSite;