import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import CloseIcon from '@material-ui/icons/Close'
import {
  Box,
  Dialog,
  IconButton,
  FormControl,
  InputLabel,
  TextField,
  Snackbar
} from '@material-ui/core'

import { StyledButton } from '../../../styles/button.module.css'

import { duplicatePage } from '../../../redux/actions/Home'
import { setNodeData } from '../../../redux/actions/Home'

import useStyles from './index.module.css'
import { useToast } from '../../hooks/toastProvider'

import DuplicateIcon from '../../../public/assets/icons/duplicate.svg'
import { TOAST_STATUS,STATUS_201 as CREATE_SUCCESS } from '../../constants'

export default function DuplicatePageModal(props) {
  const classes = useStyles()
  const { generateToast } = useToast()

  const dispatch = useDispatch()
  const [duplicateNodeTitle, setDuplicateNodeTitle] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const homeStore = useSelector(state => state.home)

  const handleDuplicate = () => {
    if (duplicateNodeTitle !== '') {
      dispatch(
        duplicatePage(props.page.id, duplicateNodeTitle, res => {
          dispatch(setNodeData(homeStore.activeNodeId, () => {}))
          setCreateLoading(false)
          showToast(res)
        })
      )
    }
    handleCloseDialog()
  }

  const handleOpenDialog = () => {
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const [createLoading, setCreateLoading] = useState(false)

  const showToast = res => {
    switch (res.status) {
      case CREATE_SUCCESS:
        generateToast(TOAST_STATUS.SUCCESS, 'Page Duplicated successfully')
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast(TOAST_STATUS.ERROR, 'Page Duplication failed')
        } else {
          generateToast(TOAST_STATUS.ERROR, res.data.msg)
        }
        break
    }
  }

  return (
    <React.Fragment>
      <IconButton onClick={handleOpenDialog} style={{ padding: '0px' }}>
        <DuplicateIcon />
      </IconButton>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <Box className={classes.addpageContainer}>
          <Box className={classes.addpageForm} display='flex'>
            <Box display='flex' className={classes.headingClosebutton}>
              <Box>
                <p className={classes.headingText}> Duplicate Page:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleCloseDialog}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={classes.formFields}>
              <FormControl
                className={classes.textfieldControl}
                variant='outlined'
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={classes.textfieldLabel}
                >
                  Page Title (File Name):
                </InputLabel>
                <TextField
                  className={classes.textfieldInput}
                  margin='dense'
                  size='small'
                  value={duplicateNodeTitle}
                  variant='outlined'
                  onChange={e => setDuplicateNodeTitle(e.currentTarget.value)}
                />
              </FormControl>
            </Box>
            <StyledButton
              onClick={handleDuplicate}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={createLoading}
            >
              Create Duplicate Page
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </React.Fragment>
  )
}
