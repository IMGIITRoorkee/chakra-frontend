import { CHECK_LOGIN } from "./actionTypes"
import axios from "axios";

export default function LoginActionCreator(code) {
    return {
        type: CHECK_LOGIN,
        payload: getUser(code)
    }
}

async function getUser(code) {
    let log = false;
    let user = null
    console.log("Inside user action", code);
    if (code !== undefined && code !== null) {
        user = axios
            .get(`http://127.0.0.1:8000/cms_auth/oauth_redirect?code=${code}`, { withCredentials: true })
            .then(res => res.data.user)
            .catch(err => {
                console.log(err);
                return null;
            })
        if (user !== null) {
            log = true;
        }


    } else {
        let res = await axios
            .get(`http://127.0.0.1:8000/cms_auth/check_login`, { withCredentials: true })
            .then(res => res.data)
            .catch(err => {
                console.log(err);
                log = false;
                return null;
            })
        if (res !== null) {
            user = res.loggedIn === true ? res.user : null;
            log = res.loggedIn;
        }
    }
    const payload = {
        user: user,
        log: log
    }
    console.log(payload);
    return payload;

}