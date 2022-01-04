import { FETCH_DATA_SUCCESS } from "./actionType";
import axios from "axios";

export const fetchData = (pageId, callback) => {
  return async (dispatch) => {
    try {
      const res = await axios.get(
        "http://localhost:8000/generator/preview/?xml_page_pk=" + pageId,
        {
          withCredentials: true,
        }
      );
      const data = res.data;
      dispatch({ type: FETCH_DATA_SUCCESS, payload: data });
      callback(res.status);
    } catch (err) {
      callback(err);
    }
  };
};
