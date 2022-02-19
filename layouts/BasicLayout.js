import { Grid } from '@material-ui/core'  
import { makeStyles } from '@material-ui/core/styles'

import { colors } from '../styles/colors.module.css'

import Navbar from '../src/components/common/Navbar'
import Footer from '../src/components/common/Footer'

import ToastProvider from '../src/hooks/toastProvider'

const useStyles = makeStyles({
  layoutContainer: {
    position: 'relative',
    overflowX: 'hidden',
    height: '100vh',
    width: '100vw',
    overflowY: 'auto'
  },
  childContainer: {
    minHeight: '90vh',
    backgroundColor: colors.ns2,
    paddingBottom: '6rem'
  }
})

export default function BasicLayout ({ children }) {
  const styles = useStyles()

  return (
    <div className={styles.layoutContainer}>
      <ToastProvider>
        <Grid container>
          <Grid item xs={12}>
            <Navbar />
          </Grid>
          <Grid className={styles.childContainer} item xs={12}>
            {children}
          </Grid>
          <Grid item xs={12}>
            <Footer />
          </Grid>
        </Grid>
      </ToastProvider>
    </div>
  )
}
