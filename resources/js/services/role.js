import { apiUrl } from "@/constants/config";
import Api from "@/utils/api";
import {Notify} from "quasar";

export function listRole(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/role/list', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function getRole(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/role/' +id+ '/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function updateRole(id, params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/role/' +id+ '/update', params).then(response => {
            Notify.create({
                message: 'Сохранено',
                color: 'primary'
            })
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        })
    })
}

export function storeRole(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/role/store', params).then(response => {
            Notify.create({
                message: 'Сохранено',
                color: 'primary'
            })
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        })
    })
}

export function deleteRole(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/role/' +id+ '/delete').then(response => {
            Notify.create({
                message: 'Удалено',
                color: 'primary'
            })
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function listPermission() {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/role/permissions').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}
