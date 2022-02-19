import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Router from 'next/router'

import { CircularProgress } from '@material-ui/core'

import PromiseAction from '../../redux/actions/Login/promiseAction'

import SidebarLayout from '../../layouts/SidebarLayout'
import Home from '../../src/components/Home'
import {PAGES} from '../../urls'

export default function PageEditForm() {
  const loginStore = useSelector(state => state.login)
  const dispatch = useDispatch()

  const loginUser = () => {
    dispatch(PromiseAction(null))
  }

  useEffect(() => {
    loginUser()
  }, [])

  useEffect(() => {
    if (loginStore.loggedIn === false) {
      Router.push(PAGES.login)
    }
  }, [loginStore])

  return loginStore.loggedIn === true ? (
    <SidebarLayout>
      <Home />
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <div></div>
  )
}
