import React, { useEffect } from 'react'
import Router from 'next/router'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'

import { Box, CircularProgress } from '@material-ui/core'

import PromiseAction from '../redux/actions/Login/promiseAction'

import SidebarLayout from '../layouts/SidebarLayout'

export default function Home(props) {
  const { auth, loggedIn } = useSelector(
    state => ({
      auth: state.login.auth,
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const gotoLogin = () => {
    return auth === false && loggedIn === false
  }
  const fromAuthForLogin = () => {
    return auth === true && loggedIn === false
  }
  const dispatch=useDispatch()

  useEffect(() => {
    if (loggedIn === undefined) {
      dispatch(PromiseAction()) //updates loggedIn state before router.push('/login')
      // Router.push('/login')
    }
  }, [])
  
  useEffect(() => {
    if (loggedIn === true) {
      Router.push('/home')
    }
    if (gotoLogin()) {
      Router.push('/login')
    }
  }, [loggedIn])

  if (fromAuthForLogin()) {
    return <CircularProgress color='secondary' />
  } else {
    return (
      <SidebarLayout>
        <Box style={{ background: '#f4f6f9', height: '100%' }}>Homepage</Box>
      </SidebarLayout>
    )
  }
}
