export const baseUrl = baseUrlCheck();
export const apiUrl = apiUrlCheck();

function baseUrlCheck() {
    const envUrl = import.meta.env.VITE_APP_URL
    if (envUrl) {
        return envUrl
    }

    return window.location.origin || 'http://127.0.0.1:8000'
}

function apiUrlCheck() {
    const envUrl = import.meta.env.VITE_API_URL
    if (envUrl) {
        return envUrl
    }

    return `${baseUrlCheck()}/api`
}
