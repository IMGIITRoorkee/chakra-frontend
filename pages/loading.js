import React from 'react'
import AuthCodeCreator from '../src/components/Login/actions/authAction'
import LoginActionCreator from '../src/components/Login/actions/loginUserAction'
import { bindActionCreators } from 'redux';
import Router from 'next/router';
import { connect } from 'react-redux';
import CircularProgress from '@mui/material/CircularProgress';

const Loading = (props) => {

    React.useEffect(() => {
        const queryParams = new URLSearchParams(window.location.search);
        const code = queryParams.get('code');
        props.getCode(code);
        props.login(code);
    }, [])

    React.useEffect(() => {
        console.log(props);
        if (props.loggedIn === true) {
            Router.push("/");
        }
    }, [props.loggedIn]);

    return <CircularProgress />
}
const mapStateToProps = state => {
    return {
        auth: state.login.auth,
        loggedIn: state.login.loggedIn
    }
}
const mapDispatchToProps = dispatch => {

    return {
        getCode: bindActionCreators(AuthCodeCreator, dispatch),
        login: (code) => {
            dispatch(LoginActionCreator(code));
        }
    };

}

export default connect(mapStateToProps, mapDispatchToProps)(Loading);