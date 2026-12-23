import { makeStyles } from '@material-ui/core/styles'

import { colors } from '../../../../styles/colors.module.css'

export const typography = {
  fontWeight: 400,
  fontFamily: 'Lato',
  marginLeft: '1rem'
}
export const footerImg = {
  ...typography,
  color: colors.ns7,
  cursor: 'pointer'
}

const useStyles = makeStyles({
  footerContainer: {
    '&.MuiBox-root': {
      backgroundColor: colors.ns5,
      fontFamily: 'Lato',
      fontStyle: 'normal',
      fontWeight: 400,
      height: '7vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      '@media (max-width: 960px)': {
        height: 'auto',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '1rem 1.25rem',
        gap: '1rem 1.75rem'
      }
    }
  },
  footerItem: {
    '&.MuiBox-root': {
      display: 'flex',
      alignItems: 'center',
      '@media (max-width: 960px)': {
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0.75rem 1.75rem'
      }
    }
  },
  footerItemItem: {
    '&.MuiBox-root': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginLeft: '5rem',
      '@media (max-width: 960px)': {
        marginLeft: 0
      }
    }
  },
  footerLinkOffset: {
    '&.MuiBox-root': {
      marginLeft: '3rem',
      '@media (max-width: 960px)': {
        marginLeft: 0
      }
    }
  },
  footerContact: {
    '&.MuiBox-root': {
      marginRight: '5rem',
      '@media (max-width: 960px)': {
        marginRight: 0
      }
    }
  },
  typography: {
    '&.MuiTypography-root': {
      fontWeight: 400,
      fontFamily: 'Lato',
      fontSize: '1.125rem',
      marginLeft: '1rem',
      '@media (max-width: 960px)': {
        marginLeft: '0.5rem',
        fontSize: '1rem',
        whiteSpace: 'nowrap'
      }
    }
  },
  footerImg: {
    '&.MuiTypography-root': {
      ...footerImg,
      '@media (max-width: 960px)': {
        marginLeft: '0.5rem'
      }
    }
  }
})

export default useStyles
