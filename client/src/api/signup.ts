import { getAxios } from "./axios.ts";

const axios = getAxios();

export const signup = async (
  username: string,
  password: string,
): Promise<any> => {
  const serverHOST = import.meta.env.VITE_SERVER_HOST || "http://localhost";
  const serverPort = import.meta.env.VITE_SERVER_PORT || 3000;
  const serverURL = `${serverHOST}:${serverPort}`;

  const data = {
    username: username,
    password: password,
  };

  return axios.post(`${serverURL}/api/signup`, data);
};
