import { useQuery } from "@apollo/client/react";
import { GET_LAUNCHES } from "../data/api/launches";

export const LaunchesListScreen = () => {
  const { loading, error, data } = useQuery(GET_LAUNCHES);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  return (
    <div className="flex flex-col">
      <div className="flex flex-col text-indigo-950">
        <div className="bg-white rounded w-[75vw] h-[75vh] mx-auto">
          {data && data.launches.length ? (
            data.launches.map((launch) => <div>{launch.mission_name}</div>)
          ) : (
            <div>No results.</div>
          )}
        </div>
      </div>
    </div>
  );
};
