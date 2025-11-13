import React from 'react';
import { Link } from 'react-router';

const Product = ({datas}) => {
    const {image,title,status,condition,price_min,price_max,_id} = datas;
    return (
        <div className="  mx-auto  card w-80 bg-green-200 p-4 hover:shadow-xl transition-all">
      <figure className="h-48 bg-gray-100">
        <img
          src={image}
          alt={title}
          className="object-cover h-full w-full"
        />
      </figure>

      <div className="card-body  p-0 mt-3">
        {/* Badge */}
        <div className="flex justify-between items-center ">
          <span className={`badge ${status === "on sale" ? "badge-secondary" : "badge-ghost"} capitalize`}>
            {status || "pending"}
          </span>
          <span className="text-sm text-gray-400">{condition}</span>
        </div>

        {/* Title */}
        <h2 className="card-title text-lg font-semibold mt-2">
          {title?.length > 30 ? title.slice(0, 30) + "..." : title}
        </h2>

        {/* Price */}
        <p className="text-lg font-bold text-violet-600 mt-2">
          ${price_min} - {price_max}
        </p>

        {/* Button */}
        <div className="card-actions mt-4">
          <Link to={`/productDetails/${_id}`} className="btn btn-outline btn-primary w-full">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
    
};

export default Product;