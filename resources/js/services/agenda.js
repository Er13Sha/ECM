import { apiUrl } from "../constants/config";
import Api from "../utils/api";

export function getAgendaList(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/agenda/list', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getAgenda(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/agenda/' + id + '/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getAgendaProtocol(id, params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/agenda/' + id + '/protocol/get', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeAgenda(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/agenda/store', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function updateAgenda(params, id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/agenda/' +id+ '/update', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeAgendaProtocol(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/agenda/protocol/store', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function checkAgenda(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/agenda/check', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
