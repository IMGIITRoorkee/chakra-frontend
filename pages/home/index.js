import SidebarLayout from '../../layouts/SidebarLayout'
import { Box, Button, SvgIcon, Typography } from '@material-ui/core'
import { withStyles } from '@material-ui/core/styles'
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

const PAGES = [
  {
    parentNode: 'Administration',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  },
  {
    parentNode: 'Convocation',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  },
  {
    parentNode: 'IITR Alumni',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  },
  {
    parentNode: 'Convocation',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  },
  {
    parentNode: 'Administration',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  },
  {
    parentNode: 'IITR Alumni',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  },
  {
    parentNode: 'Convocation',
    childNode: [
      {
        page: 'Deans Corner',
        status: 'Draft'
      },
      {
        page: 'Office Works',
        status: 'Published'
      }
    ]
  }
]

const Accordion = withStyles({
  root: {
    boxShadow: 'none',
    '&:before': {
      display: 'none'
    },

    background: colors.ns2
  }
})(MuiAccordion)

const AccordionSummary = withStyles({
  root: {
    flexDirection: 'row-reverse'
  }
})(MuiAccordionSummary)

const AccordionDetails = withStyles(theme => ({
  root: {
    padding: theme.spacing(2),
    display: 'flex',
    flexDirection: 'column',
    paddingTop: '0px'
  }
}))(MuiAccordionDetails)

export default function Home () {
  const classes = useStyles()

  return (
    <SidebarLayout>
      <Box className={classes.homeContainer}>
        <Box
          display='flex'
          justifyContent='space-between'
          className={classes.headerFlex}
        >
          <Typography style={{ color: colors.ns8 }}>
            Craft and maintain the website pages!
          </Typography>
          <Button className={classes.headerButton} variant='outlined'>
            Add new Page
          </Button>
        </Box>
        <Box display='flex' flexDirection='column'>
          {PAGES.map(node => {
            return (
              <Accordion>
                <AccordionSummary
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <Typography style={{ color: colors.ns7 }}>
                    {node.parentNode}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {node.childNode.map(page => (
                    <Box
                      display='flex'
                      justifyContent='space-between'
                      className={classes.pageFlex}
                    >
                      <Typography
                        style={{ color: colors.ns6, fontSize: '0.95rem' }}
                      >
                        {page.page}
                      </Typography>
                      {page.status === 'Draft' ? (
                        <Typography
                          style={{
                            background: 'rgb(255, 199, 0, 0.25)',
                            color: colors.yellowDraftColor
                          }}
                          className={classes.statusInfo}
                        >
                          {page.status}
                        </Typography>
                      ) : (
                        <Typography
                          style={{
                            background: 'rgb(95, 251, 41, 0.25)',
                            color: colors.greenCompletedColor
                          }}
                          className={classes.statusInfo}
                        >
                          {page.status}
                        </Typography>
                      )}
                      <Box
                        display='flex'
                        justifyContent='space-between'
                        className={classes.iconFlex}
                      >
                        <EditIcon />
                        <ViewIcon />
                        <DuplicateIcon />
                        <BuildIcon />
                        {/* Issue is coming with the default icon */}
                        {/* <SettingIcon /> */}
                      </Box>
                    </Box>
                  ))}
                </AccordionDetails>
              </Accordion>
            )
          })}
        </Box>
      </Box>
    </SidebarLayout>
  )
}
