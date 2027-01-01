import * as types from '../../types'
import { apiClient } from '../../../src/utils/apiClient'
import {
  getPageJsonAPIUrl,
  getEnglishPageJsonAPIUrl,
  getPublishAPIUrl,
  restorePageAPIUrl,
  converToHindiPageAPIUrl
} from '../../../urls'

// A second visit to the same page must also invalidate the first visit's requests.
let nextLoadId = 0

export const closeEditor = () => ({ type: types.CLOSE_EDITOR })

export const getPageJson = (pageId, onLoaded = () => {}) => {
  return async (dispatch, getState) => {
    const loadId = ++nextLoadId
    const isCurrent = () => getState().edit.loadId === loadId
    dispatch({ type: types.PAGE_LOAD_STARTED, pageId, loadId })

    apiClient.get(getEnglishPageJsonAPIUrl(pageId))
      .then(res => {
        if (isCurrent()) dispatch({ type: types.GET_ENG_PAGE_JSON, payload: res.data })
      })
      .catch(() => {}) // The English reference is optional.

    let res
    try {
      res = await apiClient.get(getPageJsonAPIUrl(pageId))
    } catch {
      if (isCurrent()) dispatch({ type: types.PAGE_LOAD_FAILED })
      return
    }
    if (!isCurrent()) return
    if (!Array.isArray(res.data?.json?.children?.[1]?.children)) {
      dispatch({ type: types.PAGE_LOAD_FAILED })
      return
    }
    dispatch({ type: types.GET_PAGE_JSON, payload: res.data })
    onLoaded(res)
  }
}

export const publishPage = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(getPublishAPIUrl(), {
        xml_page_pk: pageId
      })
      dispatch({ type: types.PUBLISH_PAGE, payload: res.data })
      callback(res.status)
    } catch (err) {
      callback(err?.response?.status || 500)
    }
  }
}

// setActiveComponentId - Action called to set the Active Component (selected in edit page)
export const setActiveComponentId = componentId => {
  return async dispatch => {
    dispatch({ type: types.SET_COMPOENENT_ID, componentId: componentId })
  }
}

// setPageJson - Action to send updated JSON of a page
export const setPageJson = (pageId, pageJson, callback) => {
  return async (dispatch, getState) => {
    const edit = getState().edit
    if (!edit.isLoaded || edit.pageId !== pageId) {
      callback(409, { msg: 'Wait for this page to load before saving.' })
      return
    }
    const isCurrent = () => getState().edit.loadId === edit.loadId
    dispatch({ type: types.SAVE_PAGE_JSON_STARTED })
    try {
      const res = await apiClient.put(getPageJsonAPIUrl(pageId), {
        page_data: pageJson
      })
      if (!isCurrent()) return
      dispatch({
        type: types.SET_PAGE_JSON,
        pageJson: res.data.json,
      })
      callback(res.status, res.data)
    } catch (err) {
      if (!isCurrent()) return
      callback(
        err?.response?.status || 500,
        err?.response?.data,
        err
      )
    } finally {
      if (isCurrent()) dispatch({ type: types.SAVE_PAGE_JSON_FINISHED })
    }
  }
}

export const addNewComponent = (pageId, completeJsonData, maxComponentId) => {
  return async dispatch => {
    dispatch({
      type: types.ADD_NEW_COMPONENT,
      pageJson: completeJsonData,
      maxComponentId: maxComponentId + 1
    })
  }
}

export const restorePage = (pageId, callback) => {
  return async (dispatch, getState) => {
    const { loadId } = getState().edit
    try {
      const res = await apiClient.get(restorePageAPIUrl(pageId))
      if (getState().edit.loadId === loadId) callback(res)
    } catch (err) {
      if (getState().edit.loadId === loadId) callback(err.response || { status: 500, data: {} })
    }
  }
}
export const hindiConvert = (pageId, callback, forceOverwrite = false) => {
  return async (dispatch, getState) => {
    const { loadId } = getState().edit
    try {
      const res = await apiClient.post(
        converToHindiPageAPIUrl(pageId),
        forceOverwrite ? { force_overwrite: true } : undefined
      )
      if (getState().edit.loadId === loadId) callback(res)
    } catch (err) {
      if (getState().edit.loadId === loadId) callback(err.response || { status: 500, data: {} })
    }
  }
}
