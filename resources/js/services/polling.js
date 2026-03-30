import { apiUrl } from "../constants/config";
import Api from "../utils/api";
import {Notify} from "quasar";

export function getPollingList(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/polling/list', params).then(response => {
            resolve(response.data)
            emitter.emit('contentLoaded', false);
        }).catch((e) => {
            reject('Ошибка при загрузке')
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storePolling(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/store', params).then(response => {
            emitter.emit('polling_dialog');
            Notify.create({
                message: 'Сохранено',
                color: 'success'
            })
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storePollingChoice(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling_choice/store', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function updatePollingChoice(params) {
    return new Promise((resolve, reject) => {
        Api.put(apiUrl + '/polling_choice/update', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function updatePolling(params, id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/' + id + '/update', params).then(response => {
            emitter.emit('polling_dialog');
            Notify.create({
                message: 'Сохранено',
                color: 'success'
            })
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}


export function getPollingData(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/' + id + '/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getPollingCount(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/' + id + '/count').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getPollingLast() {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/last').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function getPollingComment(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/' + id + '/comment').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storePollingComment(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/comment/store', params).then(response => {
            Notify.create({
                message: 'Отправлено',
                color: 'success'
            })
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function removePollingComment(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/polling/' + id + '/comment/delete').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
