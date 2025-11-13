import React, { use } from "react";
import Product from "../Product/Product";

const LatestProducts = ({ latestProducts }) => {
  const products = use(latestProducts);
  console.log(products); //out: (6)[{…}, {…}, {…}, {…}, {…}, {…}]
  return (
    <div className=" ">
       <div className=" text-2xl text-center mb-4 mt-4">
         <h1>Recent Products</h1>
       </div>
     <div className="grid grid-cols-1 md:grid-cols-3 px-25  gap-y-9">
         {products.map((datas) => (
        <Product key={datas._id} datas={datas}></Product>
      ))}
     </div>
    </div>
  );
};

export default LatestProducts;
