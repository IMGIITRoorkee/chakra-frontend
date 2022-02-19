import { useDispatch } from 'react-redux'
import React, { useRef } from 'react'
import { Box, Divider } from '@material-ui/core'

import { setActiveItems } from '../../../redux/actions/Filemanager/Item/itemActions'
import EditModalEditProvider from '../../hooks/editModalProvider'

import SidebarLayout from '../../../layouts/SidebarLayout'
import GridView from './GridView'
import ItemOptions from './ItemOptions'
import BreadCrumbs from './BreadCrumbs'
import Header from './Header'

const Filemanager = () => {
  const dispatch = useDispatch()
  const ref = useRef(null)

  const handleReset = e => {
    if (e.target === ref.current) {
      dispatch(setActiveItems([]))
    }
  }
  return (
    <SidebarLayout>
      <Box display='flex' flexDirection='column' height='100%'>
        <EditModalEditProvider>
          <div>
            <Header />
            <Box display='flex' justifyContent='space-between' margin='1rem'>
              <BreadCrumbs />
              <ItemOptions />
            </Box>
            <Divider />
          </div>
        </EditModalEditProvider>

        <div ref={ref} onClick={handleReset} style={{ flexGrow: 2 }}>
          <GridView />
        </div>
      </Box>
    </SidebarLayout>
  )
}
export default Filemanager
