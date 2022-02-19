import React, { useEffect, useState } from 'react'
import clsx from 'clsx'
import { useRouter } from 'next/router'
import { useSelector, useDispatch } from 'react-redux'

import { List, ListItem, ListItemText, Divider, Box } from '@material-ui/core'

import sideStyles from './Sidebar.module.css'

import {
  getRootNodes,
  setActiveNode,
  setNodeData
} from '../../../../redux/actions/Home'
import { PAGES } from '../../../../urls'
import { STATUS_200 } from '../../../constants'

function Sidebar() {
  const classes = sideStyles()
  const dispatch = useDispatch()
  const homeStore = useSelector(state => state.home)
  const loginStore = useSelector(state => state.login)

  const [folders, setFolders] = useState([])

  const router = useRouter()

  useEffect(() => {
    if (homeStore.rootNodes === null || homeStore.rootNodes === {}) {
      dispatch(getRootNodes(status => {}))
    } else if (homeStore.rootNodes !== {}) {
      setFolders(homeStore.rootNodes)
    }
  }, [homeStore])

  return (
    <Box className={classes.sideList}>
      <List>
        {loginStore.user && loginStore.user.is_chakra_admin && (
          <React.Fragment>
            <ListItem
              key={folders.length + 1}
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]:
                  homeStore.activeNode === 'Grant Permission'
              })}
              onClick={e => {
                router.push(PAGES.grantPermission, undefined, { shallow: true })
              }}
            >
              <ListItemText
                key={folders.length + 2}
                primary={'Grant Permission'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'Grant Permission'
                })}
              />
            </ListItem>
            <ListItem
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]:
                  homeStore.activeNode === 'Manage Permission'
              })}
              onClick={e => {
                router.push(PAGES.managePermission, undefined, { shallow: true })
              }}
            >
              <ListItemText
                primary={'Manage Permission'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'Manage Permission'
                })}
              />
            </ListItem>
            <Divider style={{ margin: '10px 0px' }} />
          </React.Fragment>
        )}
        {loginStore.user && loginStore.user.is_josh_user && (
          <React.Fragment>
            <ListItem
              key={folders.length + 3}
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]: homeStore.activeNode === 'Filemanager'
              })}
              onClick={e => {
                router.push(PAGES.fileManager, undefined, { shallow: true })
              }}
            >
              <ListItemText
                key={folders.length + 2}
                primary={'Filemanager'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'Filemanager'
                })}
              />
            </ListItem>
            <Divider style={{ margin: '10px 0px' }} />
          </React.Fragment>
        )}
        {loginStore.user && (
          <React.Fragment>
            <ListItem
              key={folders.length + 5}
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]: homeStore.activeNode === 'MenuEditor'
              })}
              onClick={e => {
                router.push(PAGES.menu, undefined, { shallow: true })
              }}
            >
              <ListItemText
                key={folders.length + 6}
                primary={'MenuEditor'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'MenuEditor'
                })}
              />
            </ListItem>
            <Divider style={{ margin: '10px 0px' }} />
          </React.Fragment>
        )}
        {folders.map((opt, index) => {
          return (
            <ListItem
              button
              key={index}
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]:
                  window.location.pathname === PAGES.home &&
                  homeStore.activeNode === opt.id
              })}
              onClick={e => {
                dispatch(
                  setActiveNode(opt.id, status => {
                    if (status === STATUS_200) {
                      dispatch(setNodeData(opt.id, () => {}))
                    }
                  })
                )
                window.location.pathname !== PAGES.home &&
                  router.push(PAGES.home, undefined, { shallow: true })
              }}
            >
              <ListItemText
                primary={opt.folder_name}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    window.location.pathname === PAGES.home &&
                    homeStore.activeNode === opt.id
                })}
              />
            </ListItem>
          )
        })}
      </List>
    </Box>
  )
}

export default Sidebar
