import { useState } from "react";

import { useAppDispatch } from "@/redux";
import { fetchHelloName } from "@/api/fetchHelloName";
import { setHelloName } from "@/redux/hello";

export const useHelloName = () => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const getHelloName = (username?: string, token?: string) => {
    if (username && token) {
      fetchHelloName(username, token).then(({ data }) => {
        setLoading(true);
        dispatch(setHelloName(data));
        setLoading(false);
      });
    } else {
      dispatch(setHelloName(undefined));
    }
  };

  return {
    getHelloName,
    loading,
  };
};
