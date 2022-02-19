import React from 'react'
import { useRouter } from 'next/router'

import { Button, Box } from '@material-ui/core'

import useStyles from './index.css'

import Robot404 from '../../../../public/assets/icons/404Robot.svg'

function Component404() {
  const router = useRouter()
  const styles = useStyles()
  return (
    <Box className={styles.container404}>
      <Box className={styles.content}>404: Content Not Found</Box>
      <Box className={styles.description}>Oops! This page does not exist!</Box>
      <Box className={styles.gobackbutton}>
        <Button className={styles.button} onClick={() => router.back()}>
          Go Back?
        </Button>
      </Box>
      <Box className={styles.robotimage}>
        <Robot404 />
      </Box>
    </Box>
  )
}
export default Component404
