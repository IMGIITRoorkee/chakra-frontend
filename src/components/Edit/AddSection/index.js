import * as React from 'react'

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  FormControlLabel,
  IconButton,
  Grid,
  Radio,
  RadioGroup,
  Box
} from '@material-ui/core'
import MuiDialogTitle from '@material-ui/core/DialogTitle'
import CheckCircleIcon from '@material-ui/icons/CheckCircle'
import RadioButtonUncheckedIcon from '@material-ui/icons/RadioButtonUnchecked'
import clsx from 'clsx'

import { addNewSection } from '../ChakraComponents/utils'
import useSaveStructure from '../useSaveStructure'

import CloseIcon from '../../../../public/assets/icons/close.svg'
import FullWidthIcon from '../../../../public/assets/icons/container-icons/fullwidth.svg'
import HalfWidthIcon from '../../../../public/assets/icons/container-icons/halfwidth.svg'
import SixtyFortyIcon from '../../../../public/assets/icons/container-icons/sixtyforty.svg'
import FortySixtyIcon from '../../../../public/assets/icons/container-icons/fortysixty.svg'
import EightyTwentyIcon from '../../../../public/assets/icons/container-icons/eightytwenty.svg'
import TwentyEightyIcon from '../../../../public/assets/icons/container-icons/twentyeighty.svg'
import useStyles from './AddSection.module.css'
import { StyledButton } from '../../../../styles/button.module.css'
import { components } from '../ChakraComponents/config'

const OPTIONS = [
  { label: 'Full Width Container', value: 'FullWidthContainer', Icon: FullWidthIcon },
  { label: 'Half Width Container', value: 'HalfWidthContainer', Icon: HalfWidthIcon },
  { label: 'Eighty Twenty Container', value: 'EightyTwentyContainer', Icon: EightyTwentyIcon },
  { label: 'Twenty Eighty Container', value: 'TwentyEightyContainer', Icon: TwentyEightyIcon },
  { label: 'Sixty Forty Container', value: 'SixtyFortyContainer', Icon: SixtyFortyIcon },
  { label: 'Forty Sixty Container', value: 'FortySixtyContainer', Icon: FortySixtyIcon }
]

export default function AddSection (props) {
  const titleId = React.useId()
  const descriptionId = React.useId()
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState(OPTIONS[0].value)

  const saveStructure = useSaveStructure(props.pageId)

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleSubmit = () => {
    const data = components[selected].dummy_json
    saveStructure(draft => addNewSection(data, draft))
    setOpen(false)
  }

  const classes = useStyles()
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <StyledButton
        variant='contained'
        onClick={handleClickOpen}
        className={classes.button}
      >
        Add New Section
      </StyledButton>
      <Dialog open={open} onClose={handleClose} aria-labelledby={titleId}>
        <MuiDialogTitle>
          <Box className={classes.dialogTitle}>
            <span id={titleId}>Add new section:</span>
            <IconButton aria-label='Close' onClick={handleClose}>
              <CloseIcon aria-hidden='true' focusable='false' />
            </IconButton>
          </Box>
        </MuiDialogTitle>
        <DialogContent>
          <DialogContentText id={descriptionId} className={classes.dialogContentText}>
            Choose a type of container to bind all the components
          </DialogContentText>
          <RadioGroup
            aria-labelledby={descriptionId}
            name='container'
            value={selected}
            onChange={event => setSelected(event.target.value)}
          >
            <Grid container spacing={2}>
              {OPTIONS.map(({ label, value, Icon }) => (
                <Grid item xs={12} sm={6} md={4} key={value}>
                  <FormControlLabel
                    value={value}
                    labelPlacement='bottom'
                    className={clsx(classes.option, selected === value && classes.optionSelected)}
                    control={
                      <Radio
                        color='default'
                        icon={<RadioButtonUncheckedIcon />}
                        checkedIcon={<CheckCircleIcon />}
                      />
                    }
                    label={
                      <span className={classes.optionLabel}>
                        <Icon aria-hidden='true' focusable='false' />
                        {label}
                      </span>
                    }
                  />
                </Grid>
              ))}
            </Grid>
          </RadioGroup>
        </DialogContent>
        <DialogActions disableSpacing className={classes.dialogAction}>
          <StyledButton variant='contained' onClick={handleSubmit}>
            Create new section
          </StyledButton>
        </DialogActions>
      </Dialog>
    </div>
  )
}
