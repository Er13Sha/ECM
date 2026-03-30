import {apiUrl} from "../constants/config";
import Api from "../utils/api";
import {Notify} from "quasar";

export function getKnowledgeList(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/knowledge/list', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getKnowledgeHistory(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/' + id + '/library').then(response => {
            resolve(response.data)
            emitter.emit('contentLoaded', false);
        }).catch((e) => {
            reject('Ошибка при загрузке')
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getKnowledgeImage(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/' + id + '/image/docs/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}


export function getKnowledge(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/' + id + '/get').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function updateKnowledgeDocs(id, params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/' + id + '/update', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject(e.response.data)
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function storeKnowledge(params) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/store', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
            resolve(response.data)
            Notify.create({
                message: 'Сохранено',
                color: 'success'
            })
        }).catch((e) => {
            reject(e.response.data)
            Notify.create({
                message: 'Ошибка',
                color: 'warning'
            })
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}

export function getKnowledgeTypes() {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/type/all').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function getKnowledgeAgency() {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/docs/agency/all').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function deleteKnowledge(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/' +id+ '/delete').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function deleteKnowledgeFile(id) {
    return new Promise((resolve, reject) => {
        Api.post(apiUrl + '/knowledge/' +id+ '/delete_file').then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        })
    })
}

export function getKnowledgeViewers(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/knowledge_viewers', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}


export function exportKnowledgeInformed(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.get(apiUrl + '/export/knowledge/not_viewed', params).then(response => {
            resolve(response.data)
        }).catch((e) => {
            reject('Ошибка при загрузке')
        }).finally(() => {
            emitter.emit('contentLoaded', false);
        })
    })
}
