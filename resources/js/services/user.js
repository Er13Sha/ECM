import { Notify } from 'quasar'
import { apiRequest } from './http'

export function logout() {
    return apiRequest({ method: 'post', url: '/logout' }, 'Ошибка')
}

export function getUsers(params) {
    return apiRequest({ method: 'post', url: '/user/list', data: params }, 'Ошибка при загрузке')
}

export function getUser(id) {
    return apiRequest({ method: 'post', url: `/user/${id}/get` }, 'Ошибка при загрузке')
}

export async function updateUser(params, id) {
    const data = await apiRequest({ method: 'post', url: `/user/${id}/update`, data: params })

    Notify.create({
        message: 'Сохранено',
        color: 'primary',
    })

    return data
}
