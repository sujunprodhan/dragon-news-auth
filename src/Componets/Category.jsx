import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromise = fetch('/category.json')
.then(res=>res.json())

const Category = () => {
const categories = use(categoryPromise)

  return (
    <div>
      <h1 className='text-xl font-bold'>All category ({categories.length})</h1>
      <div className='grid grid-cols-1 mt-5'>
        {
          categories.map(categroy =><NavLink to={`/category/${categroy.id}`} className='btn bg-base-100 border-0 hover:bg-base-200' key={categroy.id}>{categroy.name}</NavLink>)
        }
      </div>
    </div>
  );
};

export default Category;