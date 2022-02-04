import { Snackbar } from '@material-ui/core'
import React, { createContext, useContext, useState } from 'react'
import MuiAlert from '@material-ui/lab/Alert'

const vertical = 'top'
const horizontal = 'center'

const ToastContext = createContext({
  generateToast: () => {}
})

const ToastProvider = ({ children }) => {
  const [showToast, setShowToast] = useState(false)
  const [type, setType] = useState('')
  const [message, setMessage] = useState('')

  const generateToast = (type, message) => {
    setShowToast(true)
    setType(type)
    setMessage(message)
  }

  return (
    <>
      <ToastContext.Provider value={{ generateToast: generateToast }}>
        <Snackbar
          anchorOrigin={{ vertical, horizontal }}
          open={showToast}
          autoHideDuration={3000}
          onClose={() => setShowToast(false)}
        >
          <MuiAlert
            onClose={() => setShowToast(false)}
            severity={type}
            elevation={6}
            variant='filled'
          >
            {message}
          </MuiAlert>
        </Snackbar>
        {children}
      </ToastContext.Provider>
    </>
  )
}
export default ToastProvider

export const useToast = () => {
  const { generateToast } = useContext(ToastContext)
  return { generateToast }
}
