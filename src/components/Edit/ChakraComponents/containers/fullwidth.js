import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'

import { FormHeader, DropdownWithCaptionField } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { SaveButtonGroup } from '../saveButtonGroup'

import { components } from '../config'

export function FullWidthContainerEditForm(props) {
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
          title='Full Width Container'
          description='Basic Full Width container'
        />
      </div>
      <DropdownWithCaptionField
        name='background-color'
        onChange={e => {
          const newJson = data
          newJson['background-color'] = e.target.value
          setData({
            ...newJson
          })
        }}
        fieldName='Background Color'
        menu={components.FullWidthContainer.optional_fields.background}
        value={
          data['background-color']
            ? data['background-color']
            : components.FullWidthContainer.optional_fields.background[0]
        }
      />
      {!(
        props.data.label === 'FullWidthContainer' &&
        props.data['children'] !== undefined &&
        props.data.children.length > 0 &&
        props.data.children[0].label === 'TitleBox'
      ) && (
        <ComponentPalette
          componentLabel='FullWidthContainer'
          pageId={props.pageId}
        />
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
