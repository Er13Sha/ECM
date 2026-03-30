import { Notify } from 'quasar'
import { apiRequest, apiRequestWithLoader } from './http'

export function getFeedList(params) {
    return apiRequestWithLoader({ method: 'post', url: '/feed/list', data: params }, 'Ошибка при загрузке')
}

export function getFeedLast() {
    return apiRequest({ method: 'post', url: '/feed/last' }, 'Ошибка при загрузке')
}

export function getFeedAll(params) {
    return apiRequestWithLoader({ method: 'post', url: '/feed/all', data: params }, 'Ошибка при загрузке')
}

export function getFeedCategory(params) {
    return apiRequest({ method: 'post', url: '/feed/category', data: params }, 'Ошибка при загрузке')
}

export function getFeedDetail(id) {
    return apiRequest({ method: 'post', url: `/feed/${id}/get` }, 'Ошибка при загрузке')
}

export async function saveFeedDetail(id, params) {
    const data = await apiRequest({
        method: 'post',
        url: `/feed/${id}/update`,
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })

    Notify.create({
        message: 'Сохранено',
        color: 'success',
    })

    return data
}

export async function storeFeed(params) {
    const data = await apiRequest({
        method: 'post',
        url: '/feed/store',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })

    window.emitter.emit('feed_dialog')
    Notify.create({
        message: 'Сохранено',
        color: 'success',
    })

    return data
}

export async function removeFeedBanner(id) {
    const data = await apiRequest({ method: 'post', url: `/feed/${id}/banner/delete` })

    Notify.create({
        message: 'Удалено',
        color: 'success',
    })

    return data
}

export async function removeFeedFile(id, params) {
    const data = await apiRequest({ method: 'post', url: `/feed/${id}/file/delete`, data: params })

    Notify.create({
        message: 'Удалено',
        color: 'success',
    })

    return data
}
