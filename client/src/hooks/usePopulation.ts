import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/redux";
import { setPopulationData } from "@/redux/population.ts";
import { fetchPopulation } from "@/api/fetchPopulation.ts";

export const usePopulation = () => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const selectedLimit = useAppSelector(
    (state) => state.population.selectedLimit,
  );

  //TODO take offset into account
  useEffect(() => {
    fetchPopulation(selectedLimit, 4).then(({ data }) => {
      setLoading(true);
      dispatch(setPopulationData(data));
      setLoading(false);
    });
  }, [dispatch, selectedLimit]);

  return {
    loading,
  };
};
