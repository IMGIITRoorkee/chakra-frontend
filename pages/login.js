import React, { useEffect } from 'react'
import Router from 'next/router'
import { useSelector, shallowEqual, useDispatch } from 'react-redux'

import PromiseAction from '../redux/actions/Login/promiseAction'

import Login from '../src/components/Login'

export default function Authenticate(props) {
  const { loggedIn } = useSelector(
    state => ({
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const loginUser = () => {
    const queryParams = new URLSearchParams(window.location.search)
    const code = queryParams.get('code')
    console.log(queryParams,code)
    dispatch(PromiseAction(code))
  }
  const dispatch = useDispatch()

  useEffect(() => {
    loginUser()
  }, [])
  
  useEffect(() => {
    if (loggedIn === true) {
      Router.push('/')
    }
  }, [loggedIn])

  return <Login />
}
