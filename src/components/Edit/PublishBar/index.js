import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { Box } from '@material-ui/core'

import useStyles from './PublishBar.module.css'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'

import { publishPage } from '../../../../redux/actions/Edit'  

import {
  TOAST_STATUS,
  STATUS_200 as PUBLISH_SUCCESS,
  STATUS_404 as DRAFT_NOT_FOUND
} from '../../../constants'
import { PAGES } from '../../../../urls'
import { useToast } from '../../../hooks/toastProvider'

export default function PublishBar(props) {
  const classes = useStyles()
  const { generateToast } = useToast()
  const dispatch = useDispatch()

  const [publishLoading, setPublishLoading] = useState(false)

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

  const handlePublish = event => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, status => {
        setPublishLoading(false)
        showToast(status)
      })
    )
  }

  useEffect(() => {}, [showToast])

  return (
    <Box className={classes.bar}>
      <Box className={classes.saveAndExitBox}>
        <StyledButton
          variant='outlined'
          onClick={e => {
            window.open(
              `${PAGES.manage}${props.pageId}`,
              e.ctrlKey ? '_blank' : '_self'
            )
          }}
        >
          Manage
        </StyledButton>
      </Box>
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <StyledButton
            onClick={e => {
              window.open(
                `${PAGES.preview}${props.pageId}`,
                e.ctrlKey ? '_blank' : '_self'
              )
            }}
            variant='outlined'
          >
            Preview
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
    </Box>
  )
}
