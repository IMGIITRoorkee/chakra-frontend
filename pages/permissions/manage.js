import React, { useEffect } from 'react'
import Router from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

import { CircularProgress, Box } from '@material-ui/core'

import PromiseAction from '../../redux/actions/Login/promiseAction'

import SidebarLayout from '../../layouts/SidebarLayout'
import ManagePermissionForm from '../../src/components/Permissions/manage'

import {PAGES} from '../../urls'

export default function Manage(props) {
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
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <SidebarLayout>
        <ManagePermissionForm />
      </SidebarLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <Box></Box>
  )
}
