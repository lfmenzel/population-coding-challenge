import { useEffect, useState } from "react";

import { useAppDispatch } from "@/redux";
import { fetchHello } from "@/api/hello";
import { setHello } from "@/redux/hello";

export const useHello = () => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHello().then(({ data }) => {
      setLoading(true);
      dispatch(setHello(data));
      setLoading(false);
    });
  }, [dispatch]);

  return {
    loading,
  };
};
