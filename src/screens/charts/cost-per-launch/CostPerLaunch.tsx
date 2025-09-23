import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useCostPerLaunchData } from "./useCostPerLaunchData";
import { Loader } from "../../../components/Loader";

export const CostPerLaunchScreen = () => {
  const { data, loading, error } = useCostPerLaunchData();

  if (loading) return <Loader />;
  if (error) return <p className="text-center">Error : {error.message}</p>;

  return (
    <div className="flex flex-col justify-between items-center h-full">
      <p className="text-xl font-bold text-purple-700">Cost per launch</p>
      
      <ResponsiveContainer width="75%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 100 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} />
          <YAxis
            tickCount={8}
            label={{
              value: "Cost per Launch ($M)",
              angle: -90,
              position: "left",
              fill: "black",
            }}
          />
          <Bar dataKey="cost" fill="#8200db" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
