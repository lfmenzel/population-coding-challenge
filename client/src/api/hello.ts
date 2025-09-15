import { getAxios } from "./axios.ts";

const axios = getAxios();

export const fetchHello = async (): Promise<never> => {
  const params = {};

  const serverHOST = import.meta.env.VITE_SERVER_HOST || "http://localhost";
  const serverPort = import.meta.env.VITE_SERVER_PORT || 3000;
  const serverURL = `${serverHOST}:${serverPort}`;

  return axios.get(`${serverURL}/api/hello`, {
    params: params,
  });
};
