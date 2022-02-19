import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from './ChakraComponent.module.css'

import {
  TextEditField,
  FormHeader,
  ImageEditField
} from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

export function ImageEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState({})

  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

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

  return (
    <React.Fragment>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Image' description='This is a desc' />
      </div>
      <ImageEditField
        fieldName='Image Select'
        src={data.src}
        pageId={props.pageId}
        onChange={onChange}
      />
      <TextEditField
        name='alt'
        onChange={onChange}
        fieldName='Alt Text'
        size='small'
        rows={1}
        value={data.alt ? data.alt : 'There is an image here'}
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
