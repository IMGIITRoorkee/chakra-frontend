import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { setPageJson } from '../../../../redux/actions/Edit'

import useStyles from './ChakraComponent.module.css'

import {
  TextEditField,
  FormHeader,
  DropdownWithCaptionField
} from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'
import ComponentPalette from './ComponentPalette'

import { addChildComponentJSON, getParent } from './utils'
import { STATUS_200 } from '../../../constants'

export function TabContainerEditForm (props) {
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()
  const [data, setData] = useState({})

  const menu = [
    { value: 'secondary', label: 'Secondary', key: 'secondary' },
    { value: 'primary', label: 'Primary', key: 'primary' }
  ]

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
        <FormHeader
          title='Tabs Container'
          description='Select the kind of Tabs you want'
        />
      </div>
      <DropdownWithCaptionField
        name='type'
        onChange={onChange}
        fieldName='Option select'
        menu={menu}
        value={data.type ? data.type : props.data.type}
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

export function TabEditForm (props) {
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const [data, setData] = useState({})
  const dispatch = useDispatch()
  useEffect(() => {}, [props])

  const onChange = e => {
    setData({
      ...data,
      innerText: e.target.value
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

  const addComponent = entry => {
    const newJson = addChildComponentJSON(
      props.data.children[0].id,
      entry[1].dummy_json,
      editStore.pageJson
    )
    dispatch(
      setPageJson(props.pageId, newJson, status => {
        if (status !== STATUS_200) {
          console.log('Error setting page JSON')
        }
      })
    )
  }

  const getActiveKeyword = () => {
    const parent = getParent(editStore.activeComponentId, editStore.pageJson)
    if (parent === null) {
      return 'active_primary'
    }
    if (parent.type === 'primary') {
      return 'active_primary'
    } else return 'active_secondary'
  }
  return (
    <React.Fragment>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Tabs'
          description='Allows you to divide similar content into different factions'
        />
      </div>
      <TextEditField
        fieldName='Tab title'
        size='small'
        rows={1}
        value={data.innerText}
        onChange={onChange}
        maxLength={32}
      />
      <ComponentPalette
        activeKeyword={getActiveKeyword()}
        pageId={props.pageId}
        addComponent={addComponent}
        componentLabel='Tab'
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
