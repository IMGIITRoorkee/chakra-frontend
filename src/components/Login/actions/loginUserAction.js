import { CHECK_LOGIN } from "./actionTypes"
import axios from "axios";

export default function LoginActionCreator(code) {
    return {
        type: CHECK_LOGIN,
        payload: getUser(code)
    }
}

function getUser(code) {
    let error = false
    let user = null
    if (code !== undefined) {
        user = axios
            .get(`http://127.0.0.1:8000/oauth_redirect?code=${code}`, { withCredentials: true })
            .then(res => res.data.user)
            .catch(err => {
                console.log(err);
                error = true;
                return null;
            })


    } else {
        res = axios
            .get(`http://127.0.0.1:8000/check_login`, { withCredentials: true })
            .then(res => res.data)
            .catch(err => {
                console.log(err);
                error = true;
                return null;
            })
        res.loggedIn === true ? user = res.user : user = null;
        error === false ? error = !res.loggedIn : true;
    }
    return {
        user: user,
        error: error
    }

}