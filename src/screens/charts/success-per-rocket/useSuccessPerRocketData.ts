import { useQuery } from "@apollo/client/react";
import { GET_ROCKETS } from "../../../data/api/rockets";
import { getRandomColor } from "../../../data/utils/colors";

export const useSuccessPerRocketData = () => {
  const { loading, error, data } = useQuery(GET_ROCKETS, {
    variables: { limit: 100 },
  });

  const chartData = data?.rockets.map((rocket) => ({
    name: rocket.name,
    success: rocket.success_rate_pct,
    fill: getRandomColor(),
  }));

  return {
    data: chartData,
    loading,
    error,
  };
};
