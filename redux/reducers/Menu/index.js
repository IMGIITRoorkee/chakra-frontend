import { GET_ALL_MENUS, GET_MENU, UPDATE_MENU } from '../../types'

const initialState = {
  availableMenus: [],
  menu: {}
}

const menuReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_MENUS:
      return {
        ...state,
        availableMenus: action.payload
      }
    case GET_MENU:
      return {
        ...state,
        menu: action.payload
      }
    case UPDATE_MENU:
      return {
        ...state,
        menu: action.payload
      }
    default:
      return state
  }
}

export default menuReducer
