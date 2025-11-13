import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../AuthContext/AuthContext";
import Swal from "sweetalert2";
import { data } from "react-router";

const MyBids = () => {
  //ame jokhon kono email account dea web-page aa login kori,sei "email" ta "fire-base" aa set hoa jai,akhn sei email ta pete hole,"AuthProvider" ar user theke pete hobe
  const { user } = use(AuthContext);

  //web-page aa "bids" ar data gulu auto show korar jonno "state" use kora holo:
  const [bids, setBids] = useState([]);

  //useEffect use kore data fetch (email dea data match korbo,ai khane id lagbe na)..tai "dependency=email"
  useEffect(() => {
    //user ar vitore jodi email thake,taholei "if" active hobe.
    if (user?.email) {
      fetch(`http://localhost:3000/bids?buyer_email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          console.log(data); //out: (11)[{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]
          setBids(data);
        });
    }
  }, [user?.email]);

  //step:2 (remove bid)
  const handlerRemoveBid = (_id) => {
    console.log(_id);
    //sweet alert:
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        //ai line aa asa mane..."bid" ke delete korte hobe:
        fetch(`http://localhost:3000/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("After delete data", data); //OUT:After delete data {acknowledged: true, deletedCount: 1}

            //set condition: if "deletedCount" thake then delete houar modal(alert) show hobe
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your Bid has been deleted.",
                icon: "success",
              });
            }
          });

        //akhn delete hole auto "Ui" theke auto remove korar jonno "state" set korbo:
        const remainingBids = bids.filter((bid) => bid._id !== _id);
        setBids(remainingBids);
      }
    });
  };
  return (
    <>
      {/*product bid table */}
      <div className="p-6 bg-base-100 shadow-lg rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">
          My Bids:{" "}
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
                <th>Status</th>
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
                      src={user.photoURL}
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

                  <td>
                    {bid.status === "pending" ? (
                      <div className="badge badge-warning">Warning</div>
                    ) : (
                      <div className="badge badge-success">Success</div>
                    )}
                  </td>

                  <td className="text-center">
                    <button className="btn btn-xs btn-success mr-2">
                      Accept Offer
                    </button>

                    {/*step:1 (remove bid) */}
                    {/* bid ar id ...dea dibo,jeno akti fixed id ar bids ee remove hoa */}
                    <button
                      onClick={() => handlerRemoveBid(bid._id)}
                      className="btn btn-xs btn-error"
                    >
                      Remove Bid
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

export default MyBids;
