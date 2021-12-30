import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer } from './Edit'
import { homeReducer } from './Home'
import viewReducer from './View'

const reducers = {
  login: LoginReducer,
  edit: editReducer,
  home: homeReducer,
  view: viewReducer,
}

export default combineReducers(reducers)
