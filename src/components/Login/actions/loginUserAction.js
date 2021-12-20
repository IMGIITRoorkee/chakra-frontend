import { CHECK_LOGIN } from "./actionTypes"
import axios from "axios";

export default function AuthCodeCreator(code, state) {
    return {
        type: CHECK_LOGIN,
        payload: loginAction(code, loginState)
    }
}

function loginAction(code, state) {
    if (state.loggedIn === false) {
        user = axios
            .get(`http://127.0.0.1:8000/oauth_redirect?code=${code}`, { withCredentials: true })
            .then(res => res.data.user)
            .catch(err => {
                console.log(err);
            })

        return {
            ...state,
            loggedIn: true,
            user: user
        }
    }
    return state;
}