import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { IoLogoGithub } from 'react-icons/io5';

const SociallogIn = () => {
  return (
    <div>
      <h2 className="font-bold mb-5">Login With</h2>
      <div className="space-y-2">
        <button className="btn btn-secondary w-full btn-outline">
          {' '}
          <FcGoogle size={24} />
          Login With Google
        </button>
        <button className="btn w-full btn-outline">
          <IoLogoGithub size={24}/>
          Login With GitHub
        </button>
      </div>
    </div>
  );
};

export default SociallogIn;
