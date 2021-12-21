import Footer from '../src/components/common/Footer/index'
import Sidebar from '../src/components/common/Sidebar/index'
import LoginActionCreator from '../src/components/Login/actions/loginUserAction';
import CircularProgress from '@mui/material/CircularProgress';
import { connect } from 'react-redux';
import React from 'react';
import Router from 'next/router'

function Home(props) {
  console.log(props);
  const gotoLogin = () => {
    return !props.auth && !props.loggedIn;
  }
  const fromAuthForLogin = () => {
    return props.auth && !props.loggedIn;
  }

  const loginUser = () => {
    const queryParams = new URLSearchParams(window.location.search);
    const code = queryParams.get('code');
    props.login(code);
  }

  React.useEffect(() => {
    loginUser();
    if (gotoLogin()) {
      console.log(props);
      Router.push("/login");
    }
  }, []);


  if (fromAuthForLogin()) {
    return <CircularProgress color="secondary" />
  }
  else {
    return (
      <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
        <Sidebar />
        <Footer />
      </div>
    );
  }
}
const mapStateToProps = state => {
  return {
    auth: state.login.auth,
    loggedIn: state.login.loggedIn,
    user: state.login.user
  }
}
const mapDispatchToProps = dispatch => {
  return {
    login: code => dispatch(LoginActionCreator(code))
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(Home)
