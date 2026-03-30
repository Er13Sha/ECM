import { apiUrl } from "@/constants/config";
import Api from "@/utils/api";

export function getSampleList(params) {
    emitter.emit('contentLoaded', true);
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/template/list', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeSample(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/template/store', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        })
    })
}

export function deleteSample(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/template/'+ id +'/delete').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        })
    })
}
