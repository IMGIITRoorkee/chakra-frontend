import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'
import {
  TextEditField,
  DropdownWithCaptionField,
  FormHeader
} from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'
import { iconList, iconSizeList } from '../icon'
import { components } from '../config'


export function StatsCardEditForm(props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeIcon = e => {
    const newData = data
    newData.children[0]['data-icon'] = e.target.value
    setData({ ...newData })
  }

  const onChangeIconSize = e => {
    const newData = data
    newData.children[0]['data-icon-size'] = e.target.value
    setData({ ...newData })
  }

  const onChangeHeading = e => {
    const newData = data
    newData.children[1].children[0].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeDesc = e => {
    const newData = data
    newData.children[1].children[1].innerText = e.target.value
    setData({ ...newData })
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
        <FormHeader title='Stats Card' description='This is a desc' />
      </div>
      {data.children && (
        <>
          {iconList.length !== 0 && (
            <DropdownWithCaptionField
              name='data-icon'
              fieldName='Icon select'
              menu={iconList}
              onChange={onChangeIcon}
              value={data.children[0]['data-icon']}
            />
          )}
          {iconSizeList.length !== 0 && (
            <DropdownWithCaptionField
              name='data-icon-size'
              onChange={onChangeIconSize}
              fieldName='Select Icon Size'
              menu={iconSizeList}
              value={data.children[0]['data-icon-size']}
            />
          )}
          <TextEditField
            name='heading'
            onChange={onChangeHeading}
            fieldName='Title'
            size='small'
            rows={1}
            value={
              data.children[1].children[0].innerText
                ? data.children[1].children[0].innerText
                : ''
            }
            maxLength={32}
          />
          <DropdownWithCaptionField
              fieldName='Select the color of title'
              label='Title color'
              name='label'
              menu={components.Cards.types.StatsCard.optional_fields.title_colour}
            onChange = {(e) => {
              const newData = data
              newData.children[1].children[0].type = e.target.value
              setData({ ...newData })
              }}
              value={
                      data.children[1].children[0] ? data.children[1].children[0].type: components.components.Cards.types.StatsCard.optional_fields.title_colour
                  }
                    />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Sub-heading'
            size='small'
            rows={1}
            value={
              data.children[1].children[1].innerText
                ? data.children[1].children[1].innerText
                : ''
            }
            maxLength={32}
          />
          <DropdownWithCaptionField
              fieldName='Select the color of sub heading'
              label='Heading color'
              name='label'
              menu={components.Cards.types.StatsCard.optional_fields.heading_colour}
            onChange = {(e) => {
              const newData = data
              newData.children[1].children[1].type = e.target.value
              setData({ ...newData })
              }}
              value={
                      data.children[1].children[1] ? data.children[1].children[1].type: components.components.Cards.types.StatsCard.optional_fields.heading_colour
                  }
                    />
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
        menu={components.Cards.types.StatsCard.optional_fields.background}
        value={
          data['background-color']
            ? data['background-color']
            : components.Cards.types.StatsCard.optional_fields.background[0]
        }
        />
        </>
      )}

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