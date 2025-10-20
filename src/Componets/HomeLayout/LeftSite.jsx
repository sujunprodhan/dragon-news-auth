import React, { Suspense } from 'react';
import Category from '../Category';

const LeftSite = () => {

  return (
    <div>
      <Suspense fallback={<span className="loading loading-spinner text-secondary"></span>}></Suspense>
      <Category></Category>
    </div>
  );
};

export default LeftSite;