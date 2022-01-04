import SidebarLayout from '../../layouts/SidebarLayout'
import { Box, Button, SvgIcon, Typography, Grid } from '@material-ui/core'
import MuiAccordion from '@material-ui/core/Accordion'
import MuiAccordionSummary from '@material-ui/core/AccordionSummary'
import MuiAccordionDetails from '@material-ui/core/AccordionDetails'
import EditIcon from '../../public/assets/icons/edit.svg'
import ViewIcon from '../..//public/assets/icons/view.svg'
import SettingIcon from '../../public/assets/icons/setting.svg'
import DuplicateIcon from '../../public/assets/icons/duplicate.svg'
import ArrowIcon from '../../public/assets/icons/arrow.svg'
import useStyles from './index.module.css'
import { colors } from '../../styles/colors.module.css'
import BuildIcon from '@material-ui/icons/Build'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { getHomepageNode } from '../../redux/actions/Home'
import Loader from '../../src/components/common/Loader'

export default function Home () {
  const classes = useStyles()

  const dispatch = useDispatch()
  const nodeData = useSelector(state => state.home)

  const [nodes, setNodes] = useState([])
  const [specialNodes, setSpecialNodes] = useState([])

  useEffect(() => {
    dispatch(getHomepageNode())
    if (nodeData.data[nodeData.activeSpecialNode]) {
      setSpecialNodes(
        nodeData.data[nodeData.activeSpecialNode].special_leaf_nodes
      )
      setNodes(nodeData.data[nodeData.activeSpecialNode].nodes)
    }
  }, [nodeData.activeSpecialNode])

  return (
    <SidebarLayout>
      <Box
        className={classes.homeContainer}
        display='flex'
        flexDirection='column'
        justifyContent='flex-start'
      >
        <Box
          display='flex'
          justifyContent='space-between'
          flexDirection='row'
          className={classes.headerFlex}
        >
          <Typography style={{ color: colors.ns8 }}>
            Craft and maintain the website pages!
          </Typography>
          <Button className={classes.headerButton} variant='outlined'>
            Add new Page
          </Button>
        </Box>
        <Box
          display='flex'
          flexDirection='column'
          className={classes.accordionContainer}
        >
          {nodeData.isLoaded ? (
            <>
              {nodes &&
                nodes.map((node, index) => {
                  return (
                    <MuiAccordion className={classes.accordion} key={index}>
                      <MuiAccordionSummary
                        className={classes.accordionSummary}
                        expandIcon={<ArrowIcon />}
                        aria-controls='panel1a-content'
                        id='panel1a-header'
                      >
                        <Typography style={{ color: colors.ns7 }}>
                          {node.parent_node}
                        </Typography>
                      </MuiAccordionSummary>
                      <MuiAccordionDetails className={classes.accordionDetails}>
                        {node.child_node &&
                          node.child_node.map(page => (
                            <Grid
                              container
                              key={page.id}
                              className={classes.pageFlex}
                            >
                              <Grid item xs={5}>
                                <Typography
                                  style={{
                                    color: colors.ns6,
                                    fontSize: '0.95rem'
                                  }}
                                >
                                  {page.page}
                                </Typography>
                              </Grid>
                              <Grid item xs={3}>
                                {page.status === 'Draft' ||
                                  (page.status === 'draft' && (
                                    <Typography
                                      style={{
                                        background: 'rgb(255, 199, 0, 0.25)',
                                        color: colors.yellowDraftColor
                                      }}
                                      className={classes.statusInfo}
                                    >
                                      {page.status}
                                    </Typography>
                                  ))}
                                {page.status === 'Completed' ||
                                  (page.status === 'completed' && (
                                    <Typography
                                      style={{
                                        background: 'rgb(95, 251, 41, 0.25)',
                                        color: colors.greenCompletedColor
                                      }}
                                      className={classes.statusInfo}
                                    >
                                      {page.status}
                                    </Typography>
                                  ))}
                              </Grid>
                              <Grid xs={4}>
                                <Box
                                  display='flex'
                                  justifyContent='space-between'
                                  flexDirection='row'
                                  className={classes.iconFlex}
                                >
                                  <EditIcon />
                                  <ViewIcon />
                                  {page.can_duplicate && <DuplicateIcon />}

                                  <BuildIcon />
                                  {/* Issue is coming with the default icon */}
                                  {/* <SettingIcon /> */}
                                </Box>
                              </Grid>
                            </Grid>
                          ))}
                      </MuiAccordionDetails>
                    </MuiAccordion>
                  )
                })}
              <MuiAccordion className={classes.accordion}>
                <MuiAccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <Typography style={{ color: colors.ns7 }}>Pages</Typography>
                </MuiAccordionSummary>
                <MuiAccordionDetails className={classes.accordionDetails}>
                  {specialNodes &&
                    specialNodes.map((page, index) => (
                      <Grid
                        container
                        key={page.id}
                        className={classes.pageFlex}
                      >
                        <Grid item xs={5}>
                          <Typography
                            style={{ color: colors.ns6, fontSize: '0.95rem' }}
                          >
                            {page.page}
                          </Typography>
                        </Grid>
                        <Grid item xs={3}>
                          {page.status === 'Draft' ||
                            (page.status === 'draft' && (
                              <Typography
                                style={{
                                  background: 'rgb(255, 199, 0, 0.25)',
                                  color: colors.yellowDraftColor
                                }}
                                className={classes.statusInfo}
                              >
                                {page.status}
                              </Typography>
                            ))}
                          {page.status === 'Completed' ||
                            (page.status === 'completed' && (
                              <Typography
                                style={{
                                  background: 'rgb(95, 251, 41, 0.25)',
                                  color: colors.greenCompletedColor
                                }}
                                className={classes.statusInfo}
                              >
                                {page.status}
                              </Typography>
                            ))}
                        </Grid>
                        <Grid xs={4}>
                          <Box
                            display='flex'
                            justifyContent='space-between'
                            flexDirection='row'
                            className={classes.iconFlex}
                          >
                            <EditIcon />
                            <ViewIcon />
                            {page.can_duplicate && <DuplicateIcon />}
                            <BuildIcon />
                            {/* Issue is coming with the default icon */}
                            {/* <SettingIcon /> */}
                          </Box>
                        </Grid>
                      </Grid>
                    ))}
                </MuiAccordionDetails>
              </MuiAccordion>
            </>
          ) : (
            <Loader open={!nodeData.isLoaded} handleClose={() => {}} />
          )}
        </Box>
      </Box>
    </SidebarLayout>
  )
}
