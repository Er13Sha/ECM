import Api from '@/utils/api'

function normalizeError(error, fallbackMessage = 'Ошибка при загрузке') {
    return error?.response?.data || fallbackMessage
}

export async function apiRequest(config, fallbackMessage) {
    try {
        const response = await Api(config)
        return response.data
    } catch (error) {
        throw normalizeError(error, fallbackMessage)
    }
}

export async function apiRequestWithLoader(config, fallbackMessage) {
    window.emitter.emit('contentLoaded', true)

    try {
        return await apiRequest(config, fallbackMessage)
    } finally {
        window.emitter.emit('contentLoaded', false)
    }
}
