import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { Box } from '@material-ui/core'
import LaptopIcon from '@material-ui/icons/Laptop'
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid'
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid'

import useStyles from './index.module.css'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'

import { publishPage } from '../../../redux/actions/Edit'
import { fetchData } from '../../../redux/actions/Preview/index'
import { getPageInfo } from '../../../redux/actions/Common'

import Component404 from '../common/Component404'
import Header from '../common/Header'

import { useToast } from '../../hooks/toastProvider'
import {
  TOAST_STATUS,
  STATUS_200 as PUBLISH_SUCCESS,
  STATUS_200,
  STATUS_400 as DRAFT_NOT_FOUND
} from '../../constants'
import { PAGES } from '../../../urls'

function Iframe(props) {
  const classes = useStyles()
  useEffect(() => {})

  return (
    <div style={{ width: props.size }}>
      <iframe
        style={{ width: props.size }}
        src={props.src}
        className={classes.iframe}
      />
    </div>
  )
}

function PreviewComp(props) {
  const dispatch = useDispatch()
  const { generateToast } = useToast()

  const [errorfetching, setErrorFetching] = useState(false)
  const [htmlBlobUrl, setHtmlBlobUrl] = useState('')
  const previewStore = useSelector(state => state.preview)
  const [publishLoading, setPublishLoading] = useState(false)

  const handlePublish = event => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, status => {
        setPublishLoading(false)
        showToast(status)
      })
    )
  }

  const showToast = status => {
    switch (status) {
      case PUBLISH_SUCCESS:
        generateToast(TOAST_STATUS.SUCCESS, 'Published Page successfully')
        break
      case DRAFT_NOT_FOUND:
        generateToast(
          TOAST_STATUS.WARNING,
          'Please edit and save something to Publish the page'
        )
      default:
        generateToast(TOAST_STATUS.ERROR, 'Publish Page failed')
        break
    }
  }

  useEffect(() => {
    if (props.pageId !== null) {
      dispatch(
        fetchData(props.pageId, status => {
          if (status !== STATUS_200) {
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

  const getGeneratedPageURL = (code, type) => {
    const blob = new Blob([code], { type })
    const url = URL.createObjectURL(blob)
    setHtmlBlobUrl(url)
  }

  useEffect(() => {
    if (previewStore.loading === false) {
      getGeneratedPageURL(`${previewStore.data}`, 'text/html')
    }
  }, [previewStore.loading])

  useEffect(() => {}, [htmlBlobUrl])

  const previewStyles = useStyles()

  const [size, setSize] = useState('100%', '0px')
  const laptopview = () => {
    setSize('100%')
  }
  const mobileview = () => {
    setSize('768px')
  }
  const tabletview = () => {
    setSize('1023px')
  }

  switch (errorfetching) {
    case true:
      return <Component404 />
    case false:
      return (
        <Box className={previewStyles.view}>
          <Header pageId={props.pageId} />
          <Box className={previewStyles.editBlock}>
            <Box className={previewStyles.displayMode}>
              <LaptopIcon
                className={previewStyles.laptop}
                onClick={laptopview}
              />
              <TabletAndroidIcon
                className={previewStyles.tab}
                onClick={tabletview}
              />
              <PhoneAndroidIcon
                className={previewStyles.phone}
                onClick={mobileview}
              />
            </Box>
            <StyledButtonGroup>
              <StyledButton
                onClick={e => {
                  window.open(
                    `${PAGES.edit}${props.pageId}`,
                    e.ctrlKey ? '_blank' : '_self'
                  )
                }}
                variant='outlined'
              >
                Back to edit mode
              </StyledButton>
              <StyledButton
                disabled={publishLoading}
                variant='contained'
                onClick={handlePublish}
              >
                Publish
              </StyledButton>
            </StyledButtonGroup>
          </Box>
          <Box className={previewStyles.htmlParser}>
            {previewStore.loading === false && (
              <Box sx={{ width: '100%' }} className={previewStyles.htmlbox}>
                <Iframe size={size} src={htmlBlobUrl} />
              </Box>
            )}
          </Box>
        </Box>
      )
  }
}

export default PreviewComp
