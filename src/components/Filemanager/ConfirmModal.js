import React from 'react'

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from '@material-ui/core'
import { StyledButton } from '../../../styles/button.module.css'
import {
  StyledTypographyIndigo,
  StyledTypographyLight,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'

const modalTypes = item => ({
  normal: {},
  remove: {
    header: `Remove ${item}`,
    messeageObject: {
      main: <React.Fragment>Are you sure you want to remove following {item} ?</React.Fragment>,
      extras: ''
    },
    buttonColor: 'negative',
    buttonLabel: 'Remove'
  },
  save: {
    header: `Save ${item}`,
    messeageObject: {
      main: <React.Fragment>Are you sure you want to save {item} ?</React.Fragment>,
      extras: ''
    },
    buttonLabel: 'Save',
    buttonColor: 'positive'
  },
  update: {
    header: `Update ${item}`,
    messeageObject: {
      main: <React.Fragment>Are you sure you want to update {item} ?</React.Fragment>,
      extras: ''
    },
    buttonLabel: 'Update',
    buttonColor: 'positive'
  },
  reject: {
    header: `Reject ${item}`,
    messeageObject: {
      main: <React.Fragment>Are you sure you want to Reject {item} ?</React.Fragment>,
      extras: ''
    },
    buttonLabel: 'Reject',
    buttonColor: 'negative'
  },
  cancel: {
    header: `Cancel ${item}`,
    messeageObject: {
      main: <React.Fragment>Are you sure you want to cancel {item} ?</React.Fragment>,
      extras: ''
    },
    buttonLabel: 'Cancel',
    buttonColor: 'negative'
  }
})

const ConfirmModal = ({
  show = true,
  handleClose = () => {},
  handleSubmit = () => {},
  type = 'remove',
  item = 'task',
  dialogText = '',
  dialogMessage = '',
  itemList = []
}) => {
  item = itemList.length > 1 ? item + 's' : item
  const stateObject = modalTypes(item)[type]
  return (
    <Dialog
      onClick={e => {
        e.stopPropagation()
      }}
      open={show}
      onClose={handleClose}
    >
      <DialogTitle>
        <StyledTypographyLight>{stateObject.header}</StyledTypographyLight>
      </DialogTitle>
      <DialogContent>
        {dialogMessage ? (
          <StyledTypographyIndigo>{dialogMessage}</StyledTypographyIndigo>
        ) : (
          <div>
            <StyledTypographyIndigo>
              {stateObject.messeageObject.main}
            </StyledTypographyIndigo>
            <StyledTypographyLight>
              {stateObject.messeageObject.extras}
            </StyledTypographyLight>
          </div>
        )}
        {dialogText ? (
          <StyledTypographyPewterBlue>{dialogText}</StyledTypographyPewterBlue>
        ) : itemList.length ? (
          itemList.map((elem, index) => (
            <div key={index}>
              <StyledTypographyPewterBlue>
                {elem}
              </StyledTypographyPewterBlue>
            </div>
          ))
        ) : (
          ''
        )}
      </DialogContent>
      <DialogActions>
        <StyledButton onClick={handleClose} variant='outlined'>
          Cancel
        </StyledButton>
        <StyledButton onClick={handleSubmit} variant='contained'>
          {stateObject.buttonLabel}
        </StyledButton>
      </DialogActions>
    </Dialog>
  )
}
export default ConfirmModal
