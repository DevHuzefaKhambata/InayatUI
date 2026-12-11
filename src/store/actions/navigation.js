import * as actionTypes from './actionTypes';
import axios from '../../axios-api';

export const fetchNavigationSuccess = ( Navigation ) => {
    return {
        type: actionTypes.FETCH_Navigation_SUCCESS,
        Navigation: Navigation
    };
};

export const fetchNavigationFail = ( error ) => {
    return {
        type: actionTypes.FETCH_Navigation_FAIL,
        error: error
    };
};

export const fetchNavigationStart = () => {
    return {
        type: actionTypes.FETCH_Navigation_START
    };
};

export const fetchNavigation = (token, userId) => {
    return dispatch => {
        dispatch(fetchNavigationStart());

        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };
        
        // const bodyParameters = {
        //    key: "value"
        // };
        //const queryParams = '?auth=' + token + '&orderBy="userId"&equalTo="' + userId + '"';
        
        axios.get( '/Navigation/GetLinkAccess',config)
            .then( res => {
                const fetchedNavigationList = [];
                for ( let key in res.data.links ) {
                    fetchedNavigationList.push( {
                        ...res.data.links[key],
                        id: key,
                        url:res.data.links[key].url,
                        displayName:res.data.links[key].displayName
                    } );
                }
                dispatch(fetchNavigationSuccess(fetchedNavigationList));
            } )
            .catch( err => {
                dispatch(fetchNavigationFail(err));
            } );
    };
};