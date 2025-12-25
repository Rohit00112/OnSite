import axios from "axios";

const apiHandler = axios.create({
  baseURL:"http://192.168.20.180:3098/api",
  responseType: "json",
  withCredentials: true,
});
export default apiHandler;