import { initState } from '../../../../redux/initialState';
import { CODE_REQUESTED, CHECK_LOGIN } from '../actions/actionTypes';

export default function LoginReducer(state = initState, action) {
    switch (action.type) {
        case CODE_REQUESTED:
            return {
                ...state,
                auth: true
            };

        case CHECK_LOGIN:
            return {
                ...state,
                loggedIn: !action.payload.error,
                user: action.payload.user
            };

        default:
            return state;
    }
}