import * as React from 'react'

import { Box, Snackbar } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useStyles } from './PublishBar.module.css'
import { useDispatch, useSelector } from 'react-redux'
import {
  publishPage,
  restorePage,
  getPageJson,
  hindiConvert
} from '../../../../redux/actions/Edit'
import { useToast } from '../../../hooks/toastProvider'
import Link from 'next/link'
import ConfirmModal from '../../Filemanager/ConfirmModal'

const PUBLISH_SUCCESS = 200
const RESTORE_SUCCESS = 200
const HINDI_SUCCESS = 200
const DRAFT_NOT_FOUND = 404

export default function PublishBar(props) {
  const classes = useStyles()
  const { generateToast } = useToast()
  const dispatch = useDispatch()
  const userId = useSelector(state => state.login.user.id)
  const [showProgressToast, setShowProgressToast] = React.useState(false);
  const [completed, setCompleted] = React.useState(0);
  const [total, setTotal] = React.useState(0)

  const [publishLoading, setPublishLoading] = React.useState(false)
  const [publishState, setPublishState] = React.useState(PUBLISH_SUCCESS)
  const [isRestore, setIsRestore] = React.useState(false)
  const showToast = status => {
    switch (status) {
      case PUBLISH_SUCCESS:
        generateToast('success', 'Published Page successfully')
        break
      case DRAFT_NOT_FOUND:
        generateToast(
          'warning',
          'Please edit and save something to Publish the page'
        )
      default:
        generateToast('error', 'Publish Page failed')
        break
    }
  }

  const showToastRestore = res => {
    switch (res.status) {
      case RESTORE_SUCCESS:
        generateToast('success', 'Page restored to previous published version')
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast('error', 'Page restoring failed')
        } else {
          generateToast('error', res.data.msg)
        }
        break
    }
  }
  const showHindiToast = res => {
    switch (res.status) {
      case HINDI_SUCCESS:
        if (res.data.error)
          generateToast('error', res.data.error)
        else
          generateToast('success', res.data.msg)
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast('error', 'Page conversion failed')
        } else {
          generateToast('error', res.data.msg)
        }
        break
    }
  }

  const handlePublish = event => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, status => {
        setPublishState(status)
        setPublishLoading(false)
        showToast(status)
      })
    )
  }

  const handleRestore = event => {
    dispatch(
      restorePage(props.pageId, status => {
        if (status.status === RESTORE_SUCCESS) {
          dispatch(
            getPageJson(props.pageId, status => {
              setIsRestore(false)
              showToastRestore(status)
            })
          )
        } else {
          setIsRestore(false)
          showToastRestore(status)
        }
      })
    )
  }
  const handleHindiConversion = event => {
    let ws=new WebSocket('ws://localhost:60000/ws/progress/'+userId+'/')
    dispatch(
      hindiConvert(props.pageId, userId, res => {
        if (res.status === HINDI_SUCCESS) {
          dispatch(
            getPageJson(props.pageId, _ => {
              showHindiToast(res)
            })
          )
        } else {
          showHindiToast(res)
        }
      })
    )
    setCompleted(0)
    setShowProgressToast(true);
    ws.onmessage = async function (event) {
      let progress = JSON.parse(event.data)
      setCompleted(progress.done);
      setTotal(progress.total);
    }
  }

  React.useEffect(() => { }, [showToast])
  React.useEffect(() => {
    if (completed === total) {
      setShowProgressToast(false);
    }
  },[completed])

  const fillerStyles = {
    height: '100%',
    width: `${(completed/total)*100}%`,
    backgroundColor: '#4caf50',
    borderRadius: 'inherit',
    textAlign: 'right'
  }

  return (
    <Box className={classes.bar}>
      <Box className={classes.saveAndExitBox}>
        <Link href={`/manage/${props.pageId}`}>
          <a>
            <StyledButton variant='outlined'>Manage</StyledButton>
          </a>
        </Link>
        <StyledButton
          variant='contained'
          onClick={handleHindiConversion}
        >
          Convert to Hindi
        </StyledButton>
      </Box>
      {showProgressToast &&
        <div className={classes.containerStyles}>
          <div style={fillerStyles}>
          </div>
      </div>
      }
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <StyledButton
            variant='contained'
            onClick={() => {
              setIsRestore(true)
            }}
          >
            Restore
          </StyledButton>
          <Link href={`/preview/${props.pageId}`}>
            <a>
              <StyledButton variant='outlined'>Preview</StyledButton>
            </a>
          </Link>
          <StyledButton
            disabled={publishLoading}
            variant='contained'
            onClick={handlePublish}
          >
            Publish
          </StyledButton>
        </StyledButtonGroup>
        <ConfirmModal
          show={isRestore}
          handleClose={() => {
            setIsRestore(false)
          }}
          type='restore'
          handleSubmit={() => handleRestore()}
          item='page'
        />
      </Box>
    </Box>
  )
}
