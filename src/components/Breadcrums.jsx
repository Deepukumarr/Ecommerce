// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// const Breadcrums = ({title}) => {
//     const navigate = useNavigate()
//   return (
//     <div className='max-w-6xl mx-auto my-10'>
//       <h1 className='text-xl text-gray-700 font-semibold '><span className='cursor-pointer' onClick={()=>navigate('/')}>Home</span> / <span className='cursor-pointer' onClick={()=>navigate('/products')}>Products</span> / <span>{title}</span></h1>
//     </div>
//   )
// }

// export default Breadcrums
import React from "react";
import { useNavigate } from "react-router-dom";

const Breadcrums = ({ title }) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto my-6 px-4">
      <nav className="flex items-center text-sm md:text-base text-gray-500 gap-2">
        
        <span
          onClick={() => navigate("/")}
          className="cursor-pointer hover:text-red-500 transition font-medium"
        >
          Home
        </span>

        <span className="text-gray-400">/</span>

        <span
          onClick={() => navigate("/products")}
          className="cursor-pointer hover:text-red-500 transition font-medium"
        >
          Products
        </span>

        <span className="text-gray-400">/</span>

        <span className="text-gray-800 font-semibold line-clamp-1">
          {title}
        </span>
      </nav>
    </div>
  );
};

export default Breadcrums;
