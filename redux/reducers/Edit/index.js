import {
  GET_PAGE_JSON,
  SET_COMPOENENT_ID,
  SET_PAGE_JSON,
  ADD_NEW_COMPONENT,
  PUBLISH_PAGE
} from '../../types'

const initialState = {
  pageJson: {},
  isLoaded: false,
  erred: false,
  activeComponentId: -1,
  maxIdUsed: 0
}

export const editReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_PAGE_JSON: {
      return {
        ...state,
        pageJson: action.payload.json,
        activeComponentId: action.payload.body_id,
        maxIdUsed: action.payload.max_id,
        isLoaded: true
      }
    }

    case SET_COMPOENENT_ID: {
      return {
        ...state,
        activeComponentId: action.componentId
      }
    }

    case SET_PAGE_JSON: {
      return {
        ...state,
        pageJson: action.pageJson,
        isJsonLoaded: true,
        maxIdUsed: action.maxIdUsed
      }
    }

    case ADD_NEW_COMPONENT: {
      return {
        ...state,
        pageJson: action.pageJson,
        isJsonLoaded: true,
        maxIdUsed: action.maxComponentId
      }
    }
    case PUBLISH_PAGE: {
      return state
    }

    default:
      return state
  }
}
