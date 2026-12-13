import axios from "axios";

const BASE_URL = "https://diet-backend-1mkk.onrender.com";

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