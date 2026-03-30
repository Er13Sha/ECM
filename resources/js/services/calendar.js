import { apiUrl } from "../constants/config";
import Api from "../utils/api";

export function getEventEmployeeAll(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/event/employee/all', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getEventAll(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/event/all', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
export function deleteEvent(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/event/' + id + '/delete').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
