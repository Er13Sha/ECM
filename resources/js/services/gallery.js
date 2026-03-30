import { apiUrl } from "../constants/config";
import Api from "../utils/api";

export function getGalleryList(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/gallery/catalog', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getGalleryData(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/gallery/'+ id +'/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function storeGallery(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/gallery/store',  params,{headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        })
    })
}

export function deleteGallery(id) {
    return new Promise((resolve, reject) => {
        Api.delete(apiUrl + '/gallery/'+id).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        })
    })
}
