
import makeStyles from '@mui/styles/makeStyles';
import { AddPageModalColors } from '../../../styles/color.css'; 

const useStyles = makeStyles({
addpageContainer :{
      height: '100vh',
      width: '100vw',
      backgroundColor: AddPageModalColors.bgColor,
},
headingClosebutton: {
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between'
},
addpageForm: {
  position: 'absolute',
  width: '50rem',
  height: '30rem',
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  margin: 'auto',
  background: AddPageModalColors.bgColorForm,
  boxShadow: '0rem 0.25rem 1.25rem 0rem #0000001f',
  borderRadius: '0.5rem',
  paddingLeft: '4rem',
  paddingRight: '4rem',
  paddingTop: '2.4rem',
  paddingBottom: '2.4rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-evenly'
},

formFields : {
  height: '25rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-evenly'
},
headingText :{
  fontFamily: 'Work Sans, sans-serif',
  fontSize: '1.5rem',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: '0.082rem',
  letterSpacing: '0rem',
  textAlign: 'left',
  color: '#021028'
},

specialParentNode: {
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between'
},

specialnode: {
  minWidth: '40%',
  borderRadius: '0.25rem',
  backgroundColor: AddPageModalColors.formFieldbgColor
},
selectfield : {
  border: 'none',
  backgroundColor: AddPageModalColors.formFieldbgColor
},
selectfieldLabel  :{
  fontFamily: '"Work Sans", sans-serif',
  fontSize: '1rem',
  marginLeft: '-0.25rem',
  color: AddPageModalColors.formTextfieldLabel
},
parentnode  :{
  minWidth: '55%',
  borderRadius: '0.25rem',
  backgroundColor:  AddPageModalColors.formFieldbgColor
},

textfieldControl: {
  width: '100%'
},
textfieldLabel : {
  'marginLeft': '-0.75rem',
  fontFamily: 'Work Sans, sans-serif',
  fontSize: '1.2rem',
  color: AddPageModalColors.formTextfieldLabel
},
textfieldInput: {
  marginTop: '0.75rem',
  backgroundColor:AddPageModalColors.formFieldbgColor
},
templateAccess : {
  display: 'flex',
  maxHeight: '2.5rem',
  flexDirection: 'row',
  justifyContent: 'space-between'
},
initialtemplate : {
  minWidth: '40%',
  borderRadius: '0.25rem',
},

accessfield : {
  minWidth: '55%',
  maxWidth: '59%',
  borderRadius: '0.25rem',
  backgroundColor: AddPageModalColors.formFieldbgColor
},
createButton : {
  alignSelf: 'flex-start',
  color : AddPageModalColors.formCreateButtonText ,
  backgroundColor:AddPageModalColors.formCreateButton ,
  fontFamily: 'Work Sans, sans-serif',
  border: 'none',
  borderRadius: 	'0.125rem',
  textAlign: 'center',
  height: '3rem',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  letterSpacing: '0rem',
  width: '12.5rem',
  marginTop: '1rem'
},
selectedValues :{
  borderRadius: '0.25rem',
  backgroundColor: AddPageModalColors.formSelctedMultibgColor,
  height: '1.25rem'
},
 boxformultiselect : {
  marginTop: '0.25rem'
}

})
export default useStyles;