import { useEffect } from 'react'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'

import { CircularProgress, Box } from '@material-ui/core'

import PromiseAction from '../../redux/actions/Login/promiseAction'

import SidebarLayout from '../../layouts/SidebarLayout'
import MenuEditor from '../../src/components/MenuEditor'

import {PAGES} from '../../urls'

export default function Menu() {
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
      <MenuEditor />
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <Box></Box>
  )
}
