import { SET_PAGE_INFO } from '../../types'

const initialState = {
  pageInfo: null
}

const commonReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case SET_PAGE_INFO:
      return {
        ...state,
        pageInfo: payload
      }

    default:
      return state
  }
}

export default commonReducer
