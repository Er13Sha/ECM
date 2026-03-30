import { apiUrl } from "@/constants/config";
import Api from "@/utils/api";

export function getContractList(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/docs/contract/list', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getContractCatalog(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/docs/contract/catalog', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getContract(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/contract/' + id + '/get').then(response => {
            console.log(response)
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getContractAddition(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/contract/' + id + '/additional/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getContractPayment(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/contract/' + id + '/payment/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeContractPayment(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/contract/payment/store', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
export function deleteContractPayment(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/contract/payment/' + id + '/delete').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}


export function getContractAgents() {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/agent/list').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
        })
    })
}

export function storeContract(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/contract/store', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
