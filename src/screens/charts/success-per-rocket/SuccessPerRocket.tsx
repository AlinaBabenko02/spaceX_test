import {
  Legend,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useSuccessPerRocketData } from "./useSuccessPerRocketData";
import { Loader } from "../../../components/Loader";

export const SuccessPerRocketDataScreen = () => {
  const { data, loading, error } = useSuccessPerRocketData();

  if (loading) return <Loader />;
  if (error) return <p className="text-center">Error : {error.message}</p>;

  return (
    <div className="flex flex-col  items-center h-full">
      <p className="text-xl font-bold">Success per rocket (%)</p>
        <ResponsiveContainer width="95%">
          <RadialBarChart width={730} data={data} startAngle={180} endAngle={0}>
            <RadialBar
              label={{ fill: "black", position: "insideStart" }}
              background
              dataKey="success"
            />
            <Legend layout="vertical" verticalAlign="bottom" align="center" />
            <Tooltip />
          </RadialBarChart>
        </ResponsiveContainer>

    </div>
  );
};
