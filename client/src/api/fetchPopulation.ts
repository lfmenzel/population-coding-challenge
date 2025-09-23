import { getAxios } from "./axios.ts";

const axios = getAxios();

export interface Population {
  annotations: { dataset_name: string };
  columns: string[];
  data: {
    "Nation ID": string;
    Nation: string;
    Year: number;
    "Total Population": number;
  }[];
}

export const fetchPopulation = async (
  limit: string,
  offset: string,
  token?: string,
): Promise<Population> => {
  const params = {
    limit: limit,
    offset: offset,
  };

  const serverHOST = import.meta.env.VITE_SERVER_HOST || "http://localhost";
  const serverPort = import.meta.env.VITE_SERVER_PORT || 3000;
  const serverURL = `${serverHOST}:${serverPort}`;

  let headers = {};

  if (token) {
    headers = {
      Authorization: `token ${token}`,
    };
  }

  return axios.get(`${serverURL}/api/population`, {
    params: params,
    headers: headers,
  });
};
