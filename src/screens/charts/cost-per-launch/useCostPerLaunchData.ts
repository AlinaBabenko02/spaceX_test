import { useQuery } from "@apollo/client/react";
import { GET_LAUNCHES } from "../../../data/api/launches";

export const useCostPerLaunchData = () => {
  const { loading, error, data } = useQuery(GET_LAUNCHES, {
    variables: { limit: 10 },
  });

  const chartData = data?.launches.map((launch) => ({
    name: launch.mission_name,
    cost: launch.rocket.rocket.cost_per_launch / 1000000,
  }));

  return {
    data: chartData,
    loading,
    error,
  };
};
