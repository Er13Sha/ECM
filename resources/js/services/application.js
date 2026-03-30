import { apiRequest, apiRequestWithLoader } from './http'

export function getApplicationList(params) {
    return apiRequestWithLoader({ method: 'post', url: '/application/list', data: params })
}

export function getApplicationCategory() {
    return apiRequest({ method: 'post', url: '/application/category/all' })
}

export function storeApplication(params) {
    return apiRequest({
        method: 'post',
        url: '/application/store',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

export function updateApplication(id, params) {
    return apiRequest({ method: 'post', url: `/application/${id}/update`, data: params })
}

export function deleteApplication(id) {
    return apiRequest({ method: 'post', url: `/application/${id}/delete` })
}

export function getApplication(id) {
    return apiRequest({ method: 'post', url: `/application/${id}/get` })
}

export function getApplicationComment(id) {
    return apiRequest({ method: 'post', url: `/application/${id}/comment/get` })
}

export function storeApplicationComment(id, params) {
    return apiRequest({ method: 'post', url: `/application/${id}/comment/send`, data: params })
}
