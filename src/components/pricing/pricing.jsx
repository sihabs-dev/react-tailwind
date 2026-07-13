import React from "react";
import { SquareCheckBig } from "lucide-react";

const Pricing = ({ item }) => {
  const { plan, description, price, billing, features, buttonText,popular } = item;

  return (
    <div className="rounded-md text-center space-y-4 bg-gray-700 text-white ">
      <h2 className="text-2xl font-semibold mt-5">{plan}</h2>
      <p className="text-[#ffffff99]  font-medium">{description}</p>
      <h3 className="text-2xl font-bold mt-2">
        ${price} USD/{billing}
      </h3>
      <button className="btn btn-secondary">{buttonText}</button>
      
      <hr />
      
      <div className="px-3 pb-2">
        <h2 className="text-left text-xl font-medium my-2">Features:</h2>
        {features.map((item,index) => (
          <p className="flex gap-1.5" key={index}>
            <SquareCheckBig /> {item}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
