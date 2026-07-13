import { Suspense, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Camera, Heading2, Menu, X } from "lucide-react";
import navItems from "./components/navItems.js";
import Li from "./components/list.jsx";
import PricingData from "./components/pricing/pricingData.jsx";
import FirstChart from "./components/recharts/linecharts.jsx";
import axios from "axios";
import Chart from "./components/axios/chart.jsx";

function App() {
  const [open, setOpen] = useState(false);
  const list = navItems.map((item) => <Li key={item.id} item={item}></Li>);
  const handleMenu = () => {
    setOpen(!open);
  };
  const pricingPromise = fetch("/pricingData.json").then((res) => res.json());
  const studentMarksPromise = axios.get('studentMarks.json');

  return (
    <>
      <header className="flex justify-between items-center bg-gray-300 p-2.5">
        <div className="flex gap-2 items-center">
          <span
            onClick={handleMenu}
            className="flex flex-col relative md:hidden"
          >
            {open ? <X /> : <Menu />}
            {open && (
              <ul className="absolute top-11 bg-amber-300 p-1.5">{list}</ul>
            )}
          </span>
          <h1 className="text-3xl font-semibold text-green-600 ml-3.5 md:ml-0">
            Creating navbar
          </h1>
        </div>
        <ul className="hidden md:flex gap-3.5 items-center ">{list}</ul>
        <button className="btn btn-secondary">sign In</button>
      </header>
      <Suspense fallback={<h2>card is loading...</h2>}>
        <PricingData pricingPromise={pricingPromise}></PricingData>
      </Suspense>
      <FirstChart />
      <Suspense fallback={<span>axios is coming...</span>}>
        <Chart studentMarksPromise={studentMarksPromise}></Chart>
      </Suspense>
    </>
  );
}

export default App;
