import React from 'react'
import Button from '@mui/material/Button'
import { CLIENT_ID, REDIRECT_URI } from '/public/assets/utils/auth_cred.js'
import AuthCodeCreator from './actions/authAction';
import { connect } from 'react-redux';

function Login(props) {
    const redirect = () => {
        props.getCode();
        window.location.href =
            `https://stage.channeli.in/oauth/authorise?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`;
    };
    return (
        <div>
            <Button
                onClick={redirect}
                variant="outlined"
                color="secondary"
                disableElevation
            >
                Sign In with Omniport
            </Button>
        </div>
    )
}

const mapStateToProps = state => {
    return {
        auth: state.auth,
    }
}
const mapDispatchToProps = dispatch => {
    return {
        getCode: dispatch(AuthCodeCreator()),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Login)
