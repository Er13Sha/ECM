import { apiUrl } from "../constants/config";
import Api from "../utils/api";
import {Notify} from "quasar";

export function getLearningCatalog(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/learning/catalog', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getLearningCatalogDetail(id) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/learning/catalog/' + id + '/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeLearning(params) {
    return new Promise((resolve, reject) => {
        Api.post('/learning/store', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            emitter.emit('learning_form_dialog');
            Notify.create({
                message: 'Сохранено',
                color: 'success'
            })
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function removeLearning(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/learning/' + id + '/delete').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeLearningCatalog(params) {
    return new Promise((resolve, reject) => {
        Api.post('/learning/catalog/store', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeLearningDetailViewer(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/learning/viewer/store', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

