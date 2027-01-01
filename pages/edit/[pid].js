import { useState, useEffect } from 'react'
import BasicLayout from '../../layouts/BasicLayout'

import Edit from '../../src/components/Edit'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import { getPageInfo } from '../../redux/actions/Common'
import Header from '../../src/components/common/Header'
import Component404 from '../../src/components/common/Component404'
import LoadingComponent from '../../src/components/common/Loading'

export default function PageEditForm() {
  const { pid: pageId } = useRouter().query
  const loginStore = useRequireLogin()
  const [missingPage, setMissingPage] = useState(null)
  const dispatch = useDispatch()

  useEffect(() => {
    if (!pageId) return
    dispatch(getPageInfo(pageId, res => {
      setMissingPage(res?.status === 404 ? pageId : null)
    }))
  }, [pageId, dispatch])

  return loginStore.loggedIn === true ? (
    <BasicLayout>
      {pageId && pageId !== missingPage ? (
        <>
          <Header />
          <Edit pageId={pageId} />
        </>
      ) : (
        <Component404 />
      )}
    </BasicLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
