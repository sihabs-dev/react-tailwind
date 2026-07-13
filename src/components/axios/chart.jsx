
import React, { use } from "react";
import { Bar, BarChart, Legend, XAxis, YAxis,CartesianGrid, Tooltip } from "recharts";

const Chart = ({ studentMarksPromise }) => {
  const studentMarksDetails = use(studentMarksPromise);
  const studentData = studentMarksDetails.data;
//   console.log(studentData);
  const studentMarks = studentData.map((student) => {
    const details = {
      id: student.id,
      name: student.name,
      physics: student.marks.physics,
      chemistry: student.marks.chemistry,
      math: student.marks.math,
    };
    return details;
  });
    console.log(studentMarks);
    return <div>
        <BarChart width={500} height={500} data={studentMarks}>
            <Bar dataKey='math' fill="#00ff0050"></Bar>
            <Bar dataKey='physics' fill="#ff000050"></Bar>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={'name'}></XAxis>
            <YAxis></YAxis>
            <Legend></Legend>
            <Tooltip></Tooltip>
      </BarChart>
  </div>;
};

export default Chart;
