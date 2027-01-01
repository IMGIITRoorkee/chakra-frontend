import { apiClient } from '../../../src/utils/apiClient'
import { getLinkForPageUrl } from '../../../urls'
import { SET_PAGE_INFO } from '../../types'

let latestRequest = 0

export const getPageInfo = (
  pageId,
  callback = () => {},
  fallback = () => {}
) => {
  return dispatch => {
    const request = ++latestRequest
    dispatch({ type: SET_PAGE_INFO, payload: null })
    apiClient
      .get(getLinkForPageUrl(pageId))
      .then(res => {
        if (request !== latestRequest) return
        dispatch({ type: SET_PAGE_INFO, payload: res.data })
        callback(res.data)
      })
      .catch(err => {
        if (request === latestRequest) callback(err.response)
      })
  }
}
