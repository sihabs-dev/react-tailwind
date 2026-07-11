import { use } from "react";
import Pricing from "./pricing";

const PricingData = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  const pricing = pricingData.map((item) => <Pricing key={item.id} item={item}></Pricing>);
    return <div className="grid grid-cols-3 gap-5 ">{ pricing}</div>;
};

export default PricingData;
