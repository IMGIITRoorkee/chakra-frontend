import Footer from '../src/components/common/Footer/index'
import Navbar from '../src/components/common/Navbar'
import ViewComp from '../src/components/Preview'
import { Box } from '@material-ui/core'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import CircularProgress from '@material-ui/core/CircularProgress'
import React from 'react'
import Router from 'next/router'
import PromiseAction from '../redux/actions/Login/promiseAction'

export default function Home (props) {
  const { auth, loggedIn, user } = useSelector(
    state => ({
      auth: state.login.auth,
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const dispatch = useDispatch()

  const gotoLogin = () => {
    return auth === false && loggedIn === false
  }
  const fromAuthForLogin = () => {
    return auth === true && loggedIn === false
  }

  React.useEffect(() => {
    if (loggedIn === false) {
      console.log(loggedIn,auth)
      Router.push('/login')
    }
  }, [])
  React.useEffect(() => {
    if (gotoLogin()) {
      Router.push('/login')
    }
  }, [loggedIn])

  if (fromAuthForLogin()) {
    return <CircularProgress color='secondary' />
  } else {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <Navbar />
      <ViewComp/>
      <Footer />
    </div>
  )
}
}