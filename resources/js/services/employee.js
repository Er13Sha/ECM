import { Notify } from 'quasar'
import { apiRequest, apiRequestWithLoader } from './http'

export function getEmployeeList(params) {
    return apiRequestWithLoader({ method: 'post', url: '/employee/list', data: params }, 'Ошибка при загрузке')
}

export function getEmployee(id) {
    return apiRequestWithLoader({ method: 'post', url: `/employee/${id}/get` }, 'Ошибка при загрузке')
}

export function updateEmployee(id, params) {
    return apiRequestWithLoader({ method: 'post', url: `/employee/${id}/update`, data: params }, 'Ошибка при загрузке')
}

export async function storeEmployee(params) {
    const data = await apiRequestWithLoader({ method: 'post', url: '/employee/store', data: params })

    window.emitter.emit('employee_form_dialog')
    Notify.create({
        message: 'Сохранено',
        color: 'success',
    })

    return data
}

export function getEmployeeNames(params) {
    return apiRequest({ method: 'post', url: '/employee/names', data: params }, 'Ошибка при загрузке')
}

export function getDepartments() {
    return apiRequest({ method: 'post', url: '/department/all' }, 'Ошибка при загрузке')
}

export function getProfessions() {
    return apiRequest({ method: 'post', url: '/profession/all' }, 'Ошибка при загрузке')
}

export function getStatus() {
    return apiRequest({ method: 'post', url: '/employee/status/all' }, 'Ошибка при загрузке')
}
