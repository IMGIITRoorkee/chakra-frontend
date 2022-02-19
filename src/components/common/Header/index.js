import React from 'react'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos'
import InsertLinkIcon from '@material-ui/icons/InsertLink'
import { Box, Typography } from '@material-ui/core'

import useStyles from './Header.module.css'

import { getPageInfo } from '../../../../redux/actions/Common'
import { STATUS_200 } from '../../../constants'

const Header = props => {
  const previewStyles = useStyles()
  const router = useRouter()
  const dispatch = useDispatch()
  const pageInfo = useSelector(state => state.common.pageInfo)

  const callback = res => {
    if (res !== STATUS_200) {
      console.log(res)
    }
  }
  React.useEffect(() => {
    if (props.pageId !== null) {
      dispatch(getPageInfo(props.pageId))
    }
  }, [props.pageId])

  const renderParents = () => {
    let parents = []
    if (pageInfo !== null && pageInfo !== undefined) {
      parents = pageInfo.parents.split('/')
      parents.shift()
    }
    return (
      <React.Fragment>
        {parents.map(parent => {
          return (
            <React.Fragment>
              <Typography className={previewStyles.specialNode}>
                {parent}
              </Typography>
              <ArrowForwardIosIcon className={previewStyles.arrowFront} />
            </React.Fragment>
          )
        })}
      </React.Fragment>
    )
  }
  return (
    <Box className={previewStyles.titleBlock}>
      {pageInfo && (
        <React.Fragment>
          <Box className={previewStyles.titleLeft}>
            <ArrowBackIcon
              className={previewStyles.arrowBack}
              onClick={() => {
                router.back()
              }}
            />
            <span className={previewStyles.space1} />
            <Box className={previewStyles.titleGroup}>
              {renderParents()}
              <Typography className={previewStyles.pageTitle}>
                {pageInfo.title}
              </Typography>
            </Box>
          </Box>
          <Box className={previewStyles.titleRight}>
            <InsertLinkIcon className={previewStyles.arrowFront} />
            <span className={previewStyles.space2} />
            <Typography
              className={previewStyles.pageLink}
              onClick={() => {
                window.open(pageInfo.link, '_blank')
              }}
            >
              {pageInfo.link}
            </Typography>
          </Box>
        </React.Fragment>
      )}
    </Box>
  )
}

export default Header
