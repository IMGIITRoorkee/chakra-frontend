import { Box } from '@material-ui/core'
import { ToggleButton, ToggleButtonGroup } from '@material-ui/lab'
import clsx from 'clsx'
import useStyles from './viewComp.module.css'
import LaptopIcon from '@material-ui/icons/Laptop'
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid'
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchData } from '../../../redux/actions/Preview/index'
import Component404 from '../common/Component404'
import { getPageInfo } from '../../../redux/actions/Common'
import Header from '../common/Header'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'
import { usePublishPage } from '../../hooks/usePublishPage'

const DESKTOP = { width: '100%', height: '100%' }
const TABLET = { width: '768px', height: '1024px' } // iPad portrait viewport
const PHONE = { width: '390px', height: '844px' } // iPhone 14 viewport
const MODES = [
  { name: 'Desktop', size: DESKTOP, Icon: LaptopIcon, style: 'laptop' },
  { name: 'Tablet', size: TABLET, Icon: TabletAndroidIcon, style: 'tab' },
  { name: 'Phone', size: PHONE, Icon: PhoneAndroidIcon, style: 'phone' }
]
// Mobile browsers use overlay scrollbars that take no layout width.
// The frame cannot be reached from here, so the rule travels with the page HTML.
const HIDE_SCROLLBARS_STYLE =
  '<style>html, body { scrollbar-width: none } ::-webkit-scrollbar { display: none }</style>'

function Iframe (props) {
  const classes = useStyles()
  const isDevice = props.device !== DESKTOP

  return (
    <iframe
      title='Page preview'
      style={props.device}
      src={props.src}
      sandbox='allow-scripts' // the page runs in its own origin, apart from the editor
      className={clsx(classes.iframe, isDevice && classes.deviceFrame)}
    />
  )
}

function PreviewComp (props) {
  const dispatch = useDispatch()

  const [errorfetching, setErrorFetching] = React.useState(false)
  const [htmlBlobUrl, setHtmlBlobUrl] = React.useState('')
  const previewStore = useSelector(state => state.preview)
  const { publish, publishing } = usePublishPage(props.pageId)
  const [device, setDevice] = useState(DESKTOP)

  useEffect(() => {
    if (props.pageId !== null) {
      setErrorFetching(false)
      setHtmlBlobUrl('')

      dispatch(
        fetchData(props.pageId, status => {
          if (status !== 200) {
            setErrorFetching(true)
          }
        })
      )

      dispatch(
        getPageInfo(
          props.pageId,
          () => {},
          err => {
            setErrorFetching(true)
          }
        )
      )
    }
  }, [props.pageId, dispatch])

  useEffect(() => {
    const data = previewStore.data

    if (previewStore.loading || typeof data !== 'string' || data.trim() === '') {
      setHtmlBlobUrl('')
      return undefined
    }

    const html = device === DESKTOP ? data : data + HIDE_SCROLLBARS_STYLE
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    setHtmlBlobUrl(url)

    return () => {
      URL.revokeObjectURL(url)
    }
  }, [previewStore.data, previewStore.loading, device])

  const previewStyles = useStyles()

  switch (errorfetching) {
    case true:
      return <Component404 />
    case false:
      return (
        <Box className={previewStyles.view}>
          <Header />
          <Box className={previewStyles.editBlock}>
            <ToggleButtonGroup
              className={previewStyles.displayMode}
              value={device}
              exclusive
              // Clicking the active button reports null, which would clear the choice.
              onChange={(event, next) => next && setDevice(next)}
              aria-label='Preview width'
            >
              {MODES.map(({ name, size, Icon, style }) => (
                <ToggleButton
                  key={name}
                  value={size}
                  aria-label={name}
                  className={previewStyles.modeButton}
                >
                  <Icon className={previewStyles[style]} />
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            <StyledButtonGroup>
              <StyledButton
                onClick={e => {
                  window.open(
                    `/edit/${props.pageId}`,
                    e.ctrlKey ? '_blank' : '_self'
                  )
                }}
                variant='outlined'
              >
                Back to edit mode
              </StyledButton>
              <StyledButton
                disabled={publishing}
                variant='contained'
                onClick={publish}
              >
                Publish
              </StyledButton>
            </StyledButtonGroup>
          </Box>
          <Box className={previewStyles.htmlParser}>

            {previewStore.loading === false && htmlBlobUrl !== '' && (
              <Box sx={{ width: '100%' }} className={previewStyles.htmlbox}>
                <Iframe device={device} src={htmlBlobUrl} />
              </Box>
            )}
          </Box>
        </Box>
      )
  }
}

export default PreviewComp
