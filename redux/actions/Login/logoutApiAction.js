import { getLogoutAPIUrl } from '../../../urls'
import { apiClient } from '../../../src/utils/apiClient'
import { LOGOUT } from '../../types'

const LogoutApiAction = () => {
  return dispatch => {
    return apiClient
      .get(getLogoutAPIUrl(), { withCredentials: true })
      .then(res => {
        dispatch({
          type: LOGOUT
        })
      })
      .catch(err => {
        console.log(err)
        return null
      })
  }
}

export default LogoutApiAction
