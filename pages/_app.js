import React from 'react'
import PropTypes from 'prop-types'
import { Provider } from 'react-redux'
import { CookiesProvider } from 'react-cookie'
import Head from 'next/head'

import CssBaseline from '@material-ui/core/CssBaseline'
import { StylesProvider } from '@material-ui/core/styles'

import '../styles/globals.css'

import { useStore } from '../redux/store'

export default function MyApp(props) {
  const { Component, pageProps } = props
  const store = useStore(pageProps.initialReduxState)

  // Next js causes style flicker and disappear on reload
  // To fix this, we cause re-render after hydration.
  // SEE - https://stackoverflow.com/questions/58791674/material-ui-styles-flicker-in-and-disappear  for details :)

  const [key, setKey] = React.useState(0)

  React.useEffect(() => {
    setKey(1)
  }, [])

  React.useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles)
    }
  }, [])

  return (
    <StylesProvider key={key}>
      <Provider store={store}>
        <Head>
          <title>Content Management System</title>
          <meta
            name='viewport'
            content='minimum-scale=1, initial-scale=1, width=device-width'
          />
        </Head>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <CookiesProvider>
          <Component {...pageProps} />
        </CookiesProvider>
      </Provider>
    </StylesProvider>
  )
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired
}
