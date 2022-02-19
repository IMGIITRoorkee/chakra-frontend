import clsx from 'clsx'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Grid,
  Divider
} from '@material-ui/core'
import { Autocomplete } from '@material-ui/lab'

import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'
import {
  StyledTypographyDark,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'
import useStyles from './index.module.css'

import {
  getPages,
  getJoshFolders,
  getPermission,
  deletePermission
} from '../../../redux/actions/Permissions'
import { getAllNodes } from '../../../redux/actions/Home'

import { useToast } from '../../hooks/toastProvider'
import DeleteIcon from '../../../public/assets/icons/delete.svg'
import PageNodeIcon from '../../../public/assets/icons/pageNode.svg'
import GrantRoleIcon from '../../../public/assets/icons/grantRole.svg'
import { CHAKRA_ROLES, STATUS_200 as GRANT_SUCCESS_200, TOAST_STATUS } from '../../constants'

const NODE_MAINTAINER = 'nod'
const PAGE_MAINTAINER = 'pag'
const JOSH_USER = 'jos'

const getRoleDisplayName = role => {
  switch (role) {
    case NODE_MAINTAINER:
      return CHAKRA_ROLES.NODE_MAINTAINER
    case PAGE_MAINTAINER:
      return CHAKRA_ROLES.PAGE_MAINTAINER
    case JOSH_USER:
      return CHAKRA_ROLES.JOSH_USER
  }
}

function PermissionsTable(props) {
  const classes = useStyles()

  React.useEffect(() => {}, [props, props.permission])

  return (
    <Box className={classes.gridItemContainer}>
      <Box display='flex' justifyContent='space-between' alignItems='center'>
        <StyledTypographyDark className={classes.gridItemHeading}>
          Permissions:
        </StyledTypographyDark>
      </Box>
      <Box className={classes.pageAccessContainer}>
        <Grid container spacing={1}>
          {props.permissions.map(permission => {
            return (
              <React.Fragment key={permission.id}>
                <Grid item xs={4}>
                  <StyledTypographyPewterBlue>
                    {permission.user.full_name}
                  </StyledTypographyPewterBlue>
                </Grid>
                <Grid item xs={4}>
                  <StyledTypographyPewterBlue>
                    {permission.user.email}
                  </StyledTypographyPewterBlue>
                </Grid>
                <Grid item xs={3}>
                  <StyledTypographyPewterBlue>
                    {getRoleDisplayName(permission.role)}
                  </StyledTypographyPewterBlue>
                </Grid>
                <Grid item xs={1}>
                  <DeleteIcon
                    style={{ cursor: 'pointer' }}
                    onClick={e => {
                      props.onDelete(permission.id)
                    }}
                  />
                </Grid>
              </React.Fragment>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}

export default function ManagePermissionForm() {
  const classes = useStyles()
  const { generateToast } = useToast()

  const [nodes, setNodes] = React.useState({})
  const [joshFolders, setJoshFolders] = React.useState({})
  const [pages, setPages] = React.useState({})
  const [role, setRole] = React.useState('')
  const [selectedFolder, setSelectedFolder] = React.useState('')
  const [selectedPage, setSelectedPage] = React.useState('')
  const [disabled, setDisabled] = useState(false)
  const [permissionData, setPermissionData] = useState([])
  const dispatch = useDispatch()

  const handleDelete = id => {
    dispatch(
      deletePermission(id, res => {
        if (res.status === GRANT_SUCCESS_200) {
          const data = {}
          if (role === CHAKRA_ROLES.NODE_MAINTAINER) data.role = 'nod'
          else if (role === CHAKRA_ROLES.PAGE_MAINTAINER) data.role = 'pag'
          else if (role === CHAKRA_ROLES.JOSH_USER) data.role = 'jos'
          if (role === CHAKRA_ROLES.PAGE_MAINTAINER) {
            data.pk = selectedPage
          } else data.pk = selectedFolder
          dispatch(
            getPermission(data, res => {
              switch (res.status) {
                case GRANT_SUCCESS_200:
                  setPermissionData(res.data)
                  generateToast(TOAST_STATUS.SUCCESS, 'Permission Deleted')
                  setDisabled(false)
                  handleReset()
                  break
                default:
                  generateToast(TOAST_STATUS.ERROR, 'Unable to delete Permission')
                  showToast(res.status)
                  break
              }
            })
          )
        }
      })
    )
  }

  const showToast = status => {
    switch (status) {
      case GRANT_SUCCESS_200:
        break
      default:
        generateToast(TOAST_STATUS.ERROR, 'Something went wrong!')
        break
    }
  }

  React.useEffect(() => {
    dispatch(
      getAllNodes(res => {
        if (res.status === GRANT_SUCCESS_200) setNodes(res.data)
        else console.log(res)
      })
    )
    dispatch(
      getJoshFolders(res => {
        if (res.status === GRANT_SUCCESS_200) setJoshFolders(res.data)
        else console.log(res)
      })
    )
  }, [])
  React.useEffect(() => { }, [permissionData])

  const handleReset = event => {
    setSelectedPage('')
    setRole('')
    setSelectedFolder('')
    setPermissionData([])
  }

  const isSubmitDisabled = () => {
    if (role === '') {
      return true
    } else {
      if (!selectedFolder) {
        return true
      } else {
        if (role === CHAKRA_ROLES.PAGE_MAINTAINER) {
          if (!selectedPage) return true
        }
      }
    }
    return false
  }

  React.useEffect(() => {
    setSelectedPage('')
  }, [selectedFolder])

  const handleChangeFolder = (event, value) => {
    if (value) {
      if (role === CHAKRA_ROLES.PAGE_MAINTAINER) {
        dispatch(
          getPages(value.id, res => {
            if (res.status === GRANT_SUCCESS_200) setPages(res.data)
            else console.log(res)
          })
        )
      }
      setSelectedFolder(value.id)
    } else {
      setSelectedFolder('')
    }
  }

  const handleChangePage = (event, value) => {
    if (value) {
      setSelectedPage(value.id)
    } else {
      setSelectedPage('')
    }
  }

  const handleRoleChange = e => {
    setRole(e.target.value)
    setSelectedFolder('')
  }

  const handleSubmit = () => {
    setDisabled(true)
    if (role === '') {
      return
    }
    const data = {}

    if (role === CHAKRA_ROLES.NODE_MAINTAINER) data.role = 'nod'
    else if (role === CHAKRA_ROLES.PAGE_MAINTAINER) data.role = 'pag'
    else if (role === CHAKRA_ROLES.JOSH_USER) data.role = 'jos'

    if (role === CHAKRA_ROLES.PAGE_MAINTAINER) {
      data.pk = selectedPage
    } else data.pk = selectedFolder

    dispatch(
      getPermission(data, res => {
        if (res.status === GRANT_SUCCESS_200) {
          console.log(res)
          setPermissionData(res.data)
          setDisabled(false)
        } else {
          setShowToast(true)
        }
      })
    )
  }

  return (
    <Box className={classes.permissionContainer}>
      <Box className={clsx(classes.fieldBox, classes.dropDown)}>
        <span className={classes.fieldIcon}>
          <GrantRoleIcon />
        </span>
        <Box>
          <FormControl variant='outlined' className={classes.formControl}>
            <InputLabel>Role</InputLabel>
            <Select
              defaultValue={CHAKRA_ROLES.NODE_MAINTAINER}
              value={role}
              onChange={handleRoleChange}
              label='Role'
            >
              {Object.values(CHAKRA_ROLES).map((role, index) => {
                return (
                  <MenuItem key={index} value={role}>
                    {role}
                  </MenuItem>
                )
              })}
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Box className={clsx(classes.fieldBox, classes.searchField)}>
        <span className={classes.fieldIcon}>
          <PageNodeIcon />
        </span>
        <FormControl className={clsx(classes.formControl)}>
          <Autocomplete
            options={role === CHAKRA_ROLES.JOSH_USER ? joshFolders : nodes}
            getOptionLabel={option => option.path}
            key={role === '' ? true : false}
            renderInput={params => (
              <TextField
                margin='dense'
                size='medium'
                {...params}
                label='Folder'
                variant='outlined'
              />
            )}
            onChange={handleChangeFolder}
          />
        </FormControl>
      </Box>
      {role === CHAKRA_ROLES.PAGE_MAINTAINER && pages.length > 0 && (
        <Box className={clsx(classes.fieldBox, classes.searchField)}>
          <span className={classes.fieldIcon}>
            <PageNodeIcon />
          </span>
          <FormControl className={clsx(classes.formControl)}>
            <Autocomplete
              options={pages}
              getOptionLabel={option => option.title}
              renderInput={params => (
                <TextField
                  margin='dense'
                  size='medium'
                  {...params}
                  label='Page'
                  variant='outlined'
                />
              )}
              onChange={handleChangePage}
            />
          </FormControl>
        </Box>
      )}
      <StyledButtonGroup>
        <StyledButton variant='outlined' onClick={handleReset}>
          Reset
        </StyledButton>
        <StyledButton
          variant='contained'
          disabled={isSubmitDisabled() || disabled}
          onClick={handleSubmit}
        >
          View Access
        </StyledButton>
      </StyledButtonGroup>
      {permissionData && (
        <React.Fragment>
          <Divider style={{ marginTop: '20px' }} />
          <PermissionsTable
            permissions={permissionData}
            onDelete={handleDelete}
          />
        </React.Fragment>
      )}
    </Box>
  )
}
