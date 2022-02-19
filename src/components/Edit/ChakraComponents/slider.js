import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { StyledTypographyLight } from '../../../../styles/typography.module.css'

import useStyles from './ChakraComponent.module.css'

import { FormHeader } from './editFormFields'
import ComponentPalette from './ComponentPalette'
import { SaveButtonGroup } from './saveButtonGroup'

export function SliderEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()
  return (
    <React.Fragment>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Slider'
          description='Allows you to add multiple cards in a slider'
        />
      </div>
      {data.children && data.children.length > 0 && (
        <StyledTypographyLight>
          To add another {data.children[0].label} use Save and Add another Item
          in a child card
        </StyledTypographyLight>
      )}
      {(data.children === undefined || data.children.length === 0) && (
        <ComponentPalette componentLabel='Slider' pageId={props.pageId} />
      )}
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </React.Fragment>
  )
}
