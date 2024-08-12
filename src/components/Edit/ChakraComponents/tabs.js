import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import {
  TextEditField,
  FormHeader,
  DropdownWithCaptionField
} from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'
import ComponentPalette from './ComponentPalette'
import { addChildComponentJSON, getParent } from './utils'
import { useSelector, useDispatch } from 'react-redux'
import { setPageJson } from '../../../../redux/actions/Edit'

export function TabContainerEditForm (props) {
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()
  const [data, setData] = React.useState({})

  const menu = [
    { value: 'secondary', label: 'Secondary', key: 'secondary' },
    { value: 'primary', label: 'Primary', key: 'primary' },
    { value: 'event', label: 'Event', key: 'event' },
    { value: 'milestone', label: 'Milestone', key: 'milestone' }
  ]
  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  return (
    <>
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
    </>
  )
}

export function TabEditForm(props) {
  const NUM_MILESTONES = 6
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  React.useEffect(() => {}, [props])

  const onChange = e => {
    setData({
      ...data,
      innerText: e.target.value
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  React.useEffect(() => {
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
        if (status !== 200) {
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
    } else if (parent.type === 'secondary') {
      return 'active_secondary'
    }
    else if (parent.type === 'event') {
      return 'active_event'
    }
    else if (parent.type === 'milestone') {
      return 'active_milestone'
    }
    return 'active_primary'
  }

  const checkDisabled = () => {
    const parent = getParent(editStore.activeComponentId, editStore.pageJson)
    if (parent.type !== 'milestone' || parent.children.length <= NUM_MILESTONES) {
      return false
    }
    return true;
  }
  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Tabs'
          description='Allows you to divide similar content into different factions. After adding a tab ontainer, click the contents within and after selecting tab title, "save and add new item" to get horizontal tabs.'
        />
      </div>
      <TextEditField
        fieldName='Tab title'
        size='small'
        rows={1}
        value={data.innerText}
        onChange={onChange}
        maxLength={50}
      />
      <ComponentPalette
        activeKeyword={getActiveKeyword()}
        pageId={props.pageId}
        addComponent={addComponent}
        componentLabel='Tab'
      />
      <SaveButtonGroup
        disableSaveAndAdd={checkDisabled()}
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}
