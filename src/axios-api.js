// import axios from "axios";

// const instance = axios.create({
//   // baseURL:'https://localhost:44338/'
//   // baseURL:'/API/'
//   baseURL: "https://accommodation.babjisoftech.com/API/",
// });

// export default instance;

import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://localhost:7225/",
});

export default axiosInstance;