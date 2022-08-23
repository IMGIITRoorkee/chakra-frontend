import { useEffect } from 'react'
import SidebarLayout from '../../layouts/SidebarLayout'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import MenuEditor from '../../src/components/MenuEditor'
import LoadingComponent from '../../src/components/common/Loading'
import { useCallback } from 'react'

export default function Menu() {
  const loginStore = useSelector(state => state.login)
  const dispatch = useDispatch()

  const loginUser = useCallback(() => {
    dispatch(PromiseAction(null))
  },[dispatch])

  useEffect(() => {
    loginUser()
  }, [loginUser])

  useEffect(() => {
    if (loginStore.loggedIn === false) {
      Router.push('/login')
    }
  }, [loginStore])

  return loginStore.loggedIn === true ? (
    <SidebarLayout>
      <MenuEditor />
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
