import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import {
  Box,
  Typography,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@material-ui/core'

import useStyles from './index.module.css'
import { StyledTypographyLight } from '../../../../styles/typography.module.css'

import {
  deletePermission,
  resetPermissions
} from '../../../../redux/actions/Home/Permissions'

import ArrowIcon from '../../../../public/assets/icons/arrow.svg'
import DeleteIcon from '../../../../public/assets/icons/delete.svg'

export default function ViewPermission({
  specialNode,
  parentNode,
  page,
  folder,
  tabIndex
}) {
  const classes = useStyles()

  const dispatch = useDispatch()
  const nodeData = useSelector(state => state.home)

  const [pageMaintainer, setPageMaintainer] = useState([])
  const [nodeMaintainer, setNodeMaintainer] = useState([])
  const [specialNodeMaintainer, setSpecialNodeMaintainer] = useState([])
  const [joshMaintainer, setJoshMaintainer] = useState([])

  useEffect(() => {
    if (nodeData.permissions) {
      let updatedPageMaintainer = nodeData.permissions.filter(data => {
        return data.role === 'pag'
      })
      setPageMaintainer(updatedPageMaintainer)

      let updatedNodeMaintainer = nodeData.permissions.filter(data => {
        return data.content_object.folder_name === parentNode.folder_name
      })
      setNodeMaintainer(updatedNodeMaintainer)

      if (specialNode !== parentNode) {
        let updatedSpecialNodeMaintainer = nodeData.permissions.filter(data => {
          return data.content_object.folder_name === specialNode.folder_name
        })
        setSpecialNodeMaintainer(updatedSpecialNodeMaintainer)
      }

      let updatedJoshMaintainer = nodeData.permissions.filter(data => {
        return data.role === 'jos'
      })
      setJoshMaintainer(updatedJoshMaintainer)
    }
  }, [nodeData])

  useEffect(() => {
    setSpecialNodeMaintainer([])
    setPageMaintainer([])
    setNodeMaintainer([])
    dispatch(resetPermissions())
  }, [specialNode, parentNode, page])

  const handleDeleteUser = (user, pk, type, id) => {
    let data = {
      users_pk: [user.id],
      role: type,
      pk: [pk]
    }
    dispatch(deletePermission(data, id))
  }

  const renderAccordionDetail = (user, pk, type, id) => {
    return (
      <Box className={classes.userDetail}>
        <Typography>{user.full_name}</Typography>
        <DeleteIcon
          onClick={() => handleDeleteUser(user, pk, type, id)}
          style={{ cursor: 'pointer' }}
        />
      </Box>
    )
  }

  return (
    <React.Fragment>
      <Divider style={{ marginTop: '20px' }} />
      <Box className={classes.viewPermission}>
        {tabIndex === 0 ? (
          <React.Fragment>
            {specialNodeMaintainer.length > 0 && (
              <Accordion className={classes.accordion}>
                <AccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>
                    {specialNode.folder_name}
                  </StyledTypographyLight>
                </AccordionSummary>
                <AccordionDetails className={classes.accordionDetails}>
                  {specialNodeMaintainer.map(maintainer =>
                    renderAccordionDetail(
                      maintainer.user,
                      specialNode.id,
                      'nod',
                      maintainer.id
                    )
                  )}
                </AccordionDetails>
              </Accordion>
            )}
            {nodeMaintainer.length > 0 && (
              <Accordion className={classes.accordion}>
                <AccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>
                    {parentNode.folder_name}
                  </StyledTypographyLight>
                </AccordionSummary>
                <AccordionDetails className={classes.accordionDetails}>
                  {nodeMaintainer.map(maintainer =>
                    renderAccordionDetail(
                      maintainer.user,
                      parentNode.id,
                      'nod',
                      maintainer.id
                    )
                  )}
                </AccordionDetails>
              </Accordion>
            )}
            {pageMaintainer.length > 0 && (
              <Accordion className={classes.accordion}>
                <AccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>{page.title}</StyledTypographyLight>
                </AccordionSummary>
                <AccordionDetails className={classes.accordionDetails}>
                  {pageMaintainer.map(maintainer =>
                    renderAccordionDetail(
                      maintainer.user,
                      page.id,
                      'pag',
                      maintainer.id
                    )
                  )}
                </AccordionDetails>
              </Accordion>
            )}
          </React.Fragment>
        ) : (
          <React.Fragment>
            {joshMaintainer.length > 0 && (
              <AccordionDetails
                style={{ paddingTop: '20px' }}
                className={classes.accordionDetails}
              >
                {joshMaintainer.map(maintainer =>
                  renderAccordionDetail(
                    maintainer.user,
                    folder.id,
                    maintainer.role,
                    maintainer.id
                  )
                )}
              </AccordionDetails>
            )}
          </React.Fragment>
        )}
      </Box>
    </React.Fragment>
  )
}
