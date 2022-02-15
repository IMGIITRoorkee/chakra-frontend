import getUser from '../../../src/utils/getUser'
import { PROMISE, CHECK_LOGIN } from '../../types'

const PromiseAction = code => {
  return dispatch => {
    const response = dispatch({
      type: PROMISE,
      payload: getUser(code)
    })
    response.payload.then(data => {
      dispatch({
        type: CHECK_LOGIN,
        payload: data
      })
    })
  }
}

export default PromiseAction
