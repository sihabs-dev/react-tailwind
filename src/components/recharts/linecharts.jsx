import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";

const FirstChart = () => {
  const students = [
    {
      id: 1,
      name: "Rahim",
      math: 88,
      physics: 82,
      chemistry: 79,
      biology: 91,
    },
    {
      id: 2,
      name: "Karim",
      math: 75,
      physics: 89,
      chemistry: 84,
      biology: 78,
    },
    {
      id: 3,
      name: "Sadia",
      math: 94,
      physics: 90,
      chemistry: 96,
      biology: 92,
    },
    {
      id: 4,
      name: "Nusrat",
      math: 68,
      physics: 72,
      chemistry: 70,
      biology: 74,
    },
    {
      id: 5,
      name: "Tanvir",
      math: 81,
      physics: 77,
      chemistry: 85,
      biology: 80,
    },
  ];
  return (
    <div>
      <LineChart width={500} height={500} data={students}>
        <CartesianGrid stroke="#aaaaaa80" strokeDasharray="4 2" />
        <Line
          dataKey={"math"}
          type="monotone"
          strokeWidth={5}
          strokeDasharray="5 5"
        ></Line>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Legend />
        <Tooltip></Tooltip>
        {/* <Line dataKey={'chemistry'} stroke='white'></Line>
        <Line dataKey={'physics'} stroke='green'></Line> */}
      </LineChart>
      <AreaChart data={students} width={500} height={500}>
        <Area
          type="monotone"
          dataKey="math"
          stroke="#8884d8"
          fillOpacity={1}
          fill="url(#colorUv)"
        />
        <Area dataKey={'chemistry'} stroke="#82ca9d" type='monotone' fill="url(#colorPv)"></Area>
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="6%" stopColor="#8884d8" stopOpacity={0.6} />
            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Tooltip></Tooltip>
      </AreaChart>
    </div>
  );
};

export default FirstChart;
