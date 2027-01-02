import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'
const useStyles = makeStyles({
  dialogTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    font: 'Work Sans',
    fontColor: colors.ns9,
    width: '100%'
  },
  dialogContentText: {
    font: 'Work Sans',
    fontColor: colors.ns7,
    fontSize: '0.875rem',
    fontWeight: '400',
    marginBottom: '8px'
  },
  dialogAction: {
    display: 'flex',
    justifyContent: 'flex-start'
  },
  button: {
    marginBottom: '20px'
  },
  option: {
    width: '100%',
    height: '100%',
    margin: 0,
    padding: '8px',
    justifyContent: 'flex-end',
    border: `2px solid ${colors.ns5}`,
    borderRadius: '4px',
    backgroundColor: colors.white,
    color: colors.ns9,
    textAlign: 'center',
    '&:has(input:focus-visible)': {
      outline: `3px solid ${colors.ns8}`,
      outlineOffset: '2px'
    }
  },
  optionSelected: {
    borderColor: colors.ns9,
    boxShadow: `inset 0 0 0 2px ${colors.ns9}`,
    backgroundColor: colors.ns3
  },
  optionLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  }
})

export default useStyles
