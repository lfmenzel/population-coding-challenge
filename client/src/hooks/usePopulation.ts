import { useState } from "react";

import { useAppDispatch, useAppSelector } from "@/redux";
import { setPopulationData } from "@/redux/population.ts";
import { fetchPopulation } from "@/api/fetchPopulation.ts";

export const usePopulation = () => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const selectedLimit = useAppSelector(
    (state) => state.population.selectedLimit,
  );

  const getPopulation = (token?: string) => {
    if (token) {
      fetchPopulation(selectedLimit, "4", token).then(({ data }) => {
        setLoading(true);
        dispatch(setPopulationData(data));
        setLoading(false);
      });
    } else {
      dispatch(setPopulationData([]));
    }
  };

  return {
    getPopulation,
    loading,
  };
};
