import { useEffect, useState } from "react";

import { useAppDispatch } from "@/redux";
import { fetchHelloName } from "@/api/fetchHelloName";
import { setHelloName } from "@/redux/hello";

export const useHelloName = () => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHelloName("Eye Able").then(({ data }) => {
      setLoading(true);
      dispatch(setHelloName(data));
      setLoading(false);
    });
  }, [dispatch]);

  return {
    loading,
  };
};
