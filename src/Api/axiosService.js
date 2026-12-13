import axios from "axios";

const BASE_URL = "http://localhost:3000";

const axiosService = (method, url, reqBody = {}) => {
  return axios({
    method,
    url: `${BASE_URL}${url}`,
    data: reqBody,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export default axiosService;