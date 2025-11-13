import React, { use, useEffect, useRef, useState } from "react";
import { data, useLoaderData } from "react-router";
import { AuthContext } from "../../AuthContext/AuthContext";
import { useContext } from "react";
import Swal from "sweetalert2";

const ProductDetails = () => {
  //data from authProvider
  const { user, loading } = useContext(AuthContext);
  //data from mongodb
  const detailsProduct = useLoaderData();
  console.log(detailsProduct);

  //1:---------(start)------id dea fixed product ar bids gulur data "db" theke fetch kora holo "useEffect" use kore
  //state ar moddhe data gulu set korlam:
  const [bids, setBids] = useState([]);
  console.log(bids);
  useEffect(() => {
    //db theke fetch kora holo:
    fetch(`http://localhost:3000/products/bids/${detailsProduct._id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Bid for this product", data); //out:Bid for this product (2)[{…}, {…}]

        //state a bids data set korlam:
        setBids(data);
      });
  }, [detailsProduct._id]);
  //1:---------(end)------id dea fixed product ar bids gulur data "db" theke fetch kora holo "useEffect" use kore

  //modal ar sob code ke "ref(modal ar dialog aa use korbo,tahole modal ar all code peye jabe)" use kore "const bidModalRef = useRef(null)" ar "bidModalRef" ar moddhe nea aslam
  const bidModalRef = useRef(null);

  // যদি এখনো user load না হয়, তাহলে loader দেখাও
  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // safe fallback values
  const userName = user?.displayName || "";
  const userEmail = user?.email || "";
  console.log(userName);
  const {
    title,
    price_min,
    price_max,
    category,
    condition,
    usage,
    description,
    email,
    location,
    status,
    created_at,
    seller_name,
    seller_contact,
    seller_image,
    image,
  } = detailsProduct;

  const postedDate = new Date(created_at).toLocaleDateString();

  //modal handle function: ai function active hole "bid" korar modal show  hobe
  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  //bid related value pabo je function pabo:
  const handlerBidForm = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const bid = parseFloat(form.bid.value);

    console.log(name, email, bid, detailsProduct._id); //outosman osman bangladeshibd789@gmail.com sdfdf 6748a0024

    //1:----------------(start)------(bid ar info "db" aa post)....making a variable that contain "bid-user" info
    //ai data gulu ke server side aa "Post" korbo....then "server-side" theke "db" base aa send("insertOne" method to db) korar code set kora ace already

    //newBid ar vitore kono "id" add korlam na,karon "mongodb" nijei "id" generate kore add kore dibe...ame jkhon ui te auto bids gulur data show korbo...tokhon "db" ar oi generate kora "id" tao add kore "state" ar vitore data add korbo
    const newBid = {
      product: detailsProduct._id, //ata hocce product id.
      buyer_name: name,
      buyer_email: email,
      buyer_image: user?.photoURL,
      bid_price: bid,
      status: "pending",
    };

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          // ✅ এখন modal manually বন্ধ করো
          bidModalRef.current.close();

          //sweetalert2:
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Your bid has been placed",
            showConfirmButton: false,
            timer: 1700,
          });

          //add the new bid to state: ata korle web-page aa auto "bids" gulur data show korbe
          //state aa data add korar time aa id add kora hocce manually:
          newBid.id = data.insertedId; //ai id rr mongo db ar id same
          const newBids = [...bids, newBid];
          //sorting kora holo hightest to lowest:
          newBids.sort((a, b) => b.bid_price - a.bid_price);
          setBids(newBids);
        }
        console.log("after placing bid", data); //out: {acknowledged: true, insertedId: '6913c2f05167ae710e3715cd'}
      });
    //1:----------------(end)------(bid ar info "db" aa post)...step:2-->(index.js)
  };
  return (
    <>
      {/* // bid product info: */}
      <div className=" bg-base-100 shadow-lg rounded-lg p-8 grid md:grid-cols-2 gap-6 mb-7">
        {/* Left Section - Image & Description */}
        <div>
          <figure className="w-full h-64 bg-base-200 rounded-md overflow-hidden">
            <img
              src={image}
              alt={title}
              className="object-cover w-full h-full"
            />
          </figure>

          <div className="mt-4">
            <h2 className="text-xl font-semibold mb-2">Product Description</h2>
            <p className="text-sm">
              <span className="font-semibold">Condition:</span>{" "}
              <span className="capitalize">{condition}</span>
            </p>
            <p className="text-sm mb-2">
              <span className="font-semibold">Usage:</span> {usage}
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Right Section - Details */}
        <div>
          <button
            onClick={() => window.history.back()}
            className="btn btn-link text-sm mb-2"
          >
            ← Back To Products
          </button>

          <h1 className="text-2xl font-bold mb-1">{title}</h1>
          <span className="badge badge-outline mb-4">{category}</span>

          <div className="text-2xl font-bold text-success mb-2">
            ${price_min} - ${price_max}
          </div>
          <p className="text-sm text-gray-500 mb-4">Price starts from</p>

          <div className="border-t border-base-300 pt-3 mb-4">
            <h3 className="font-semibold mb-1">Product Details</h3>
            <p className="text-sm">Posted: {postedDate}</p>
          </div>

          <div className="border-t border-base-300 pt-3">
            <h3 className="font-semibold mb-2">Seller Information</h3>
            <div className="flex items-center gap-3 mb-2">
              <img
                src={seller_image}
                alt={seller_name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{seller_name}</p>
                <p className="text-xs text-gray-500">{location}</p>
              </div>
            </div>
            <p className="text-sm">
              <span className="font-semibold">Email:</span> {email}
            </p>
            <p className="text-sm mb-2">
              <span className="font-semibold">Contact:</span> {seller_contact}
            </p>
            <span
              className={`badge ${
                status === "sold" ? "badge-error" : "badge-success"
              }`}
            >
              {status === "sold" ? "Sold Out" : "On Sale"}
            </span>
          </div>

          <button
            onClick={handleBidModalOpen}
            className="btn btn-primary w-full mt-6"
          >
            I Want To Buy This Product
          </button>

          {/* modal code start*/}
          {/* Open the modal using document.getElementById('ID').showModal() method */}

          {/* ai line ta ignore kore amra react use kore modal ta active korbo */}
          {/* <button className="btn btn-primary w-full mt-6" onClick={()=>document.getElementById('my_modal_5').showModal()}> I Want To Buy This Product</button> */}
          <dialog
            ref={bidModalRef}
            id="my_modal_5"
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg">Give the best offer!</h3>
              <p className="py-4">Offer something seller can not resist</p>
              <div className=" ">
                <form onSubmit={handlerBidForm} method="dialog">
                  <fieldset className="fieldset">
                    {/* name input */}
                    <label className="label">Name</label>
                    <input
                      type="text"
                      name="name"
                      className="input"
                      defaultValue={userName}
                      placeholder="name"
                    />

                    {/* Email input */}
                    <label className="label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="input"
                      defaultValue={userEmail}
                      placeholder="email"
                    />

                    {/* bid input */}
                    <label className="label">Bid</label>
                    <input
                      type="text"
                      name="bid"
                      className="input"
                      placeholder="Your Bid"
                    />
                    <button className="btn btn-neutral mt-4">
                      Place your bid
                    </button>
                  </fieldset>
                </form>
                <div className="modal-action">
                  <form method="dialog">
                    <button className="btn">Cancel</button>
                  </form>
                </div>
              </div>
            </div>
          </dialog>

          {/* modal code end*/}
        </div>
      </div>

      {/*product bid table */}
      <div className="p-6 bg-base-100 shadow-lg rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4">
          Bids For This Product:{" "}
          <span className="text-purple-500">
            {bids.length.toString().padStart(2, "0")}
          </span>
        </h2>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            {/* Table Head */}
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th>SL No</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {bids.map((bid, index) => (
                <tr key={bid.id || index}>
                  {/* amr data ta array of object,tai first object(array ar first data) ar jonno "index=0",2nd object ar jonno "index=1"....akhn "map" kore first "bid" ar jonno "index+1=1", and "bid" ar 2nd data ar jonno "index=1" */}
                  <td>{index + 1}</td>
                  <td className="flex items-center gap-3">
                    <img
                      src={image}
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                    <div>
                      <div className="font-semibold">{bid.buyer_name}</div>
                      {/* <div className="text-sm text-gray-500">
                        {" "}
                        ${price_min} - ${price_max}
                      </div> */}
                    </div>
                  </td>

                  <td>
                    <div className="flex items-center gap-2">
                      {/* <img
                        className="w-13 h-13 border-2 rounded-full object-cover"
                        src={seller_image}
                        alt=""
                      /> */}

                      <div>
                        {/* <div className="font-medium">{seller_name}</div> */}
                        <div className="text-sm text-gray-500">
                          {bid.buyer_email}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="font-semibold text-gray-700">
                    ${bid.bid_price}
                  </td>

                  <td className="text-center">
                    <button className="btn btn-xs btn-success mr-2">
                      Accept Offer
                    </button>
                    <button className="btn btn-xs btn-error">
                      Reject Offer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
