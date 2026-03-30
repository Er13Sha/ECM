import { Notify } from 'quasar'
import { apiRequest, apiRequestWithLoader } from './http'

export function getProjectList() {
    return apiRequestWithLoader({ method: 'post', url: '/project/list' })
}

export function getProject(id) {
    return apiRequestWithLoader({ method: 'post', url: `/project/${id}/get` })
}

export async function storeProject(params) {
    const data = await apiRequestWithLoader({
        method: 'post',
        url: '/project/store',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })

    window.emitter.emit('project_form_dialog')
    Notify.create({
        message: 'Сохранено',
        color: 'success',
    })

    return data
}

export function getProjectMessage(params) {
    return apiRequestWithLoader({ method: 'post', url: '/message/get/project', data: params })
}

export function storeProjectMesssage(params) {
    return apiRequestWithLoader({
        method: 'post',
        url: '/message/send/project',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

export function storeProjectEmployee(params) {
    return apiRequestWithLoader({
        method: 'post',
        url: '/project/employee/store',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

export function removeProjectEmployee(params) {
    return apiRequestWithLoader({
        method: 'post',
        url: '/project/employee/remove',
        data: params,
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}
