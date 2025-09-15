import { getAxios } from "./axios.ts";

const axios = getAxios();

export const fetchHelloName = async (name: string): Promise<never> => {
  const params = {
    name: name,
  };

  const serverHOST = import.meta.env.VITE_SERVER_HOST || "http://localhost";
  const serverPort = import.meta.env.VITE_SERVER_PORT || 3000;
  const serverURL = `${serverHOST}:${serverPort}`;

  return axios.get(`${serverURL}/api/helloName`, {
    params: params,
  });
};
