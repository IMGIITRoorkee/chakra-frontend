import {
    FETCH_DATA_REQUEST,
    FETCH_DATA_SUCCESS,
    FETCH_DATA_FAILURE,
  } from "./actionType";
  import axios from 'axios';
  
  export const fetchDataRequest = () => {
    return {
      type: FETCH_DATA_REQUEST,
    };
  };
  export const fetchDataSuccess = (data) => {
    return {
      type: FETCH_DATA_SUCCESS,
      payload: data, //payload is data that your reducer will use to update the state
    };
  };
  export const fetchDataFailure = (error) => {
    return {
      type: FETCH_DATA_FAILURE,
      payload: error,
    };
  };
  
  export const fetchData=(pageId)=>{
      return function(dispatch){
          dispatch(fetchDataRequest())
          console.log('get')
          // axios.get('https://iitr.ac.in/institute/pages/The_Institute.html')
          // axios.get("http://localhost:8000/generator/preview/?xml_page_pk=2", { headers: {"Authorization" : "Basic YWRtaW46cGFzcw=="} })
          axios.get("http://localhost:8000/generator/preview/?xml_page_pk="+pageId, { withCredentials: true })
          .then(response=>{
              const data=response.data
              dispatch(fetchDataSuccess(data))
          })
          .catch(error=>{
              //error.message is error
              dispatch(fetchDataFailure(error.message))
          })
      }
  }