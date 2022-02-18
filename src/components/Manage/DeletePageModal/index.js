import * as React from 'react'
import Router from 'next/router'
import { useDispatch } from 'react-redux'

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'

import { deletePage } from '../../../../redux/actions/Manage'
import { useToast } from '../../../hooks/toastProvider'

import { TOAST_STATUS } from '../../../constants'

export default function DeletePageModal(props) {
  const dispatch = useDispatch()
  const { generateToast } = useToast()

  const DELETE_SUCCESS = 200

  const [deleteLoading, setDeleteLoading] = React.useState(false)

  const showToast = status => {
    switch (status) {
      case DELETE_SUCCESS:
        generateToast(TOAST_STATUS.SUCCESS, 'Deleted Page successfully')
        break
      default:
        generateToast(TOAST_STATUS.ERROR, 'Delete Page failed')
        break
    }
  }

  const handleDelete = () => {
    dispatch(
      deletePage(props.pageId, status => {
        setDeleteLoading(false)
        showToast(status)
        if (status === 200) {
          Router.push('/home/')
        }
      })
    )
  }

  return (
    <Dialog open={props.open}>
      <DialogTitle>Are you sure you want to delete this page?</DialogTitle>
      <DialogContent>
        This is a permanent action. Page once deleted can not be recovered.
      </DialogContent>
      <DialogActions>
        <StyledButtonGroup>
          <StyledButton
            variant='outlined'
            disabled={deleteLoading}
            onClick={() => {
              handleDelete()
            }}
          >
            YES
          </StyledButton>
          <StyledButton variant='contained' onClick={props.onClose}>
            NO
          </StyledButton>
        </StyledButtonGroup>
      </DialogActions>
    </Dialog>
  )
}
