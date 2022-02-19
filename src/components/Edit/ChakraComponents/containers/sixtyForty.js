import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'

import { FormHeader } from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'

export function SixtyFortyContainerEditForm (props) {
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
          title='Sixty Forty Width Container'
          description='Basic sixty forty container'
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

export function FortySixtyContainerEditForm (props) {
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
          title='Forty Sixty Container'
          description='Basic Forty Sixty container'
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
