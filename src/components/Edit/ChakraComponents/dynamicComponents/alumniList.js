import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'

import {
  TextEditField,
  FormHeader,
  DropdownWithCaptionField
} from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'

import { degreeChoices } from './utils/degreeChoices'

export function AlumniListEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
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
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <React.Fragment>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Alumni List'
          description='Add degree, branch and year of passing, and we will generate the alumni list according to ChannelI data'
        />
      </div>
      <DropdownWithCaptionField
        fieldName='Select degree'
        menu={degreeChoices}
        name='degree'
        label='degree'
        onChange={onChange}
        value={data.degree}
      />
      <TextEditField
        fieldName='Branch'
        size='small'
        rows={1}
        name='branch'
        value={data.branch}
        onChange={onChange}
        maxLength={100}
      />
      <TextEditField
        fieldName='Year of Passing'
        size='small'
        rows={1}
        name='year'
        value={data.year}
        onChange={onChange}
        maxLength={5}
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
