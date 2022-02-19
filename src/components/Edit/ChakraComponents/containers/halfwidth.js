import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'

import { FormHeader, DropdownWithCaptionField } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { SaveButtonGroup } from '../saveButtonGroup'

import { components } from '../config'

export function HalfWidthContainerEditForm (props) {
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
          title='Half Width Container'
          description='Basic Half Width container to put two components parallely in equal partitions'
        />
      </div>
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

export function FirstContainerEditForm (props) {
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
          title='First Half Container'
          description='First Half container'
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
        fieldName='First Background Color'
        menu={components.FirstContainer.optional_fields['background']}
        value={
          data['background-color']
            ? data['background-color']
            : components.FirstContainer.optional_fields['background'][0]
        }
      />
      <ComponentPalette
        componentLabel='FirstContainer'
        pageId={props.pageId}
        activeKeyword={data.activeKeyword}
      />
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

export function SecondContainerEditForm (props) {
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
          title='Second Half Container'
          description='Second Half container'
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
        fieldName='First Background Color'
        menu={components.SecondContainer.optional_fields['background']}
        value={
          data['background-color']
            ? data['background-color']
            : components.SecondContainer.optional_fields['background'][0]
        }
      />
      <ComponentPalette
        componentLabel='SecondContainer'
        pageId={props.pageId}
        activeKeyword={data.activeKeyword}
      />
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
