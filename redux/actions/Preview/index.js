import {
  FETCH_DATA_REQUEST,
  FETCH_DATA_SUCCESS,
  FETCH_DATA_FAILURE
} from './actionType'
import axios from 'axios'

// export const fetchDataRequest = () => {
//   return {
//     type: FETCH_DATA_REQUEST
//   }
// }
// export const fetchDataSuccess = data => {
//   return {
//     type: FETCH_DATA_SUCCESS,
//     payload: data // payload is data that your reducer will use to update the state
//   }
// }
// export const fetchDataFailure = error => {
//   return {
//     type: FETCH_DATA_FAILURE,
//     payload: error
//   }
// }

export const fetchData = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await axios.get(
        'http://localhost:8000/generator/preview/?xml_page_pk=' + pageId,
        {
          withCredentials: true
        }
      )
      const data = res.data
      dispatch({ type: FETCH_DATA_SUCCESS, payload: data })
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}
