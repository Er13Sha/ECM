/**
 * This code block can be directly in your main.js file if you keep it this simple
 * otherwise extract it to its own file and require it in main.js
 *
 * Don't forget that the code below will be executed within every request.
 *
 */

import Api from './api.js'
import {apiUrl} from "@/constants/config";

let disabled_loaded_content = [
    apiUrl + '/employee/names',
    apiUrl + '/department/all',
    apiUrl + '/profession/all',
    apiUrl + '/employee/status/all',
    apiUrl + '/event/get',
    apiUrl + '/event/status/all',
    apiUrl + '/event/employee/all',
    apiUrl + '/feed_like/get',
    apiUrl + '/feed/category',
    apiUrl + '/priority/all',
    apiUrl + 'notification/clear',
    apiUrl + '/docs/type/all',
    apiUrl + '/docs/agency/all'
];

Api.interceptors.request.use(function (config) {
    // emitter.emit('contentLoaded', true);

    if(disabled_loaded_content.indexOf(config.url) > -1){
        // emitter.emit('contentLoaded', false);
    }

    return config;
});

Api.interceptors.response.use(
    (response) => {
        if(disabled_loaded_content.indexOf(response.config.url) > -1) {
            // emitter.emit('contentLoaded', false);
        }
        return response
    },
    (err) => {
        if(err.response) {
            if (err.response.statusText === 'Unauthorized') {
                localStorage.removeItem('token');
                localStorage.removeItem('employee');
            }
        }

        return Promise.reject(err);
    }
)
