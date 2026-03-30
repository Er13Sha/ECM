import { apiRequest, apiRequestWithLoader } from './http'

export function getTrustList(params) {
    return apiRequestWithLoader({ method: 'post', url: '/docs/trust/list', data: params }, 'Ошибка при загрузке')
}

export function getTrustAdditionalList(params) {
    return apiRequestWithLoader({ method: 'post', url: '/docs/trust/additional/list', data: params }, 'Ошибка при загрузке')
}

export function getTrustCatalog(params) {
    return apiRequestWithLoader({ method: 'post', url: '/docs/trust/catalog', data: params }, 'Ошибка при загрузке')
}

export function storeTrust(params) {
    return apiRequest({
        method: 'post',
        url: '/docs/trust/store',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

export function updateTrust(id, params) {
    return apiRequest({
        method: 'post',
        url: `/docs/trust/${id}/update`,
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

export function getTrust(id) {
    return apiRequest({ method: 'post', url: `/docs/trust/${id}/get` })
}

export function getTrustHistory(id) {
    return apiRequest({ method: 'post', url: `/docs/trust/${id}/history` })
}

export function getCatalogById(year) {
    return apiRequestWithLoader({ method: 'get', url: `/docs/trust/catalog/${year}` }, 'Ошибка при загрузке')
}
