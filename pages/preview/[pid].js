import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Router, { useRouter } from 'next/router'

import { CircularProgress, Box } from '@material-ui/core'

import PromiseAction from '../../redux/actions/Login/promiseAction'

import ViewComp from '../../src/components/Preview'
import BasicLayout from '../../layouts/BasicLayout'

import {PAGES} from '../../urls'

export default function Preview(props) {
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

  const [pageId, setPid] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const { pid } = router.query
    if (typeof pid !== 'undefined') {
      setPid(pid)
    }
  }, [router])

  useEffect(() => {}, [pageId])
  return loginStore.loggedIn === true ? (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <BasicLayout>
        {pageId && pageId !== undefined && <ViewComp pageId={pageId} />}
      </BasicLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <Box></Box>
  )
}
