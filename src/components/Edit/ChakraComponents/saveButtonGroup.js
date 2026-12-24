import * as React from 'react'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { save } from './utils'
import useStyles from './ChakraComponent.module.css'
import { useToast } from '../../../hooks/toastProvider'

const saveAndAddBlackList = ['FirstContainer', 'SecondContainer']

export function SaveButtonGroup (props) {
  const classes = useStyles()
  const { generateToast } = useToast()

  const saveItem = (addSibling = false) => {
    save(
      props.dispatch,
      props.pageId,
      props.activeComponentId,
      props.data,
      props.pageJson,
      generateToast,
      addSibling
    )
  }

  return (
    <StyledButtonGroup className={classes.saveButtonGroup}>
      <StyledButton
        variant='outlined'
        onClick={() => saveItem()}
      >
        Save Item
      </StyledButton>
      {!saveAndAddBlackList.includes(props.data.label) &&
        !(
          props.data.label === 'FullWidthContainer' &&
          props.data['children'] !== undefined &&
          props.data.children.length > 0 &&
          props.data.children[0].label === 'TitleBox'
        ) && (
          <StyledButton
            variant='contained'
            disabled={props.disableSaveAndAdd}
            onClick={() => saveItem(true)}
          >
            Save and add new Item
          </StyledButton>
        )}
    </StyledButtonGroup>
  )
}
