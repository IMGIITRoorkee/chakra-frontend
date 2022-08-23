import Login from '../src/components/Login'
import { useSelector, shallowEqual, useDispatch } from 'react-redux'
import React from 'react'
import Router from 'next/router'
import PromiseAction from '../redux/actions/Login/promiseAction'
import { useCallback } from 'react'

export default function Authenticate (props) {
  const { loggedIn } = useSelector(
    state => ({
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const loginUser = useCallback(() => {
    const queryParams = new URLSearchParams(window.location.search)
    const code = queryParams.get('code')
    dispatch(PromiseAction(code))
  },[dispatch])
  const dispatch = useDispatch()

  React.useEffect(() => {
    loginUser()
    // dispatch(PromiseAction())
  }, [loginUser])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/home')
    }
  }, [loggedIn])

  return <Login />
}
