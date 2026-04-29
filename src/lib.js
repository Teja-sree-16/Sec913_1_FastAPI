import axios from "axios";

export const imgurl = "/";

export function callApi(method, url, data, responseHandler) {
  axios({
    method: method,
    url: "http://127.0.0.1:8000" + url,
    data: data,
  })
    .then((res) => {
      responseHandler(res.data);
    })
    .catch((err) => {
      console.log("API Error:", err);

      if (err.response && err.response.data && err.response.data.detail) {
        alert(err.response.data.detail);
      } else {
        alert("Backend not running or server error");
      }
    });
}