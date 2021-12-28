import makeStyles from '@mui/styles/makeStyles'
import { colors } from '../../styles/colors.module.css'

const useStyles = makeStyles({
  homeContainer: {
    fontFamily: 'Work Sans',
    background: colors.ns2,
    height: '100%',
    padding: '40px 50px',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    }
  },
  headerFlex: {
    margin: '30px'
  },
  headerButton: {
    color: colors.ns9,
    fontFamily: 'Work Sans',
    border: `2px solid ${colors.ns9}`,
    borderRadius: '2px',
    textTransform: 'capitalize',
    '&:hover': {
      border: `2px solid ${colors.ns9}`
    }
  },
  pageFlex: {
    margin: '10px',
    paddingLeft: '5px'
  },
  statusInfo: {
    fontSize: '0.8rem',
    borderRadius: '4px',
    padding: '1px 5px'
  },
  iconFlex: {
    width: '150px'
  }
})

export default useStyles
