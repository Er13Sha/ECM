import { apiUrl } from "../constants/config";
import Api from "../utils/api";

export function getNotaryItems(params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/notary', params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}
export function getAllNotaryItems(params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/notary_all', params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}


export function getNotaryGenerateItems(params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/notary_generate', params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}


export function generateNotary(params) {
   return new Promise((resolve, reject) => {
      Api.post(apiUrl + '/notary_generate', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject(e.response.data)
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}

export function getNotaryItem(id, params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/notary/'+ id, params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}

export function deleteNotary(id, params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.delete(apiUrl + '/notary/'+ id, params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}

export function importNotaryFile(params) {
   return new Promise((resolve, reject) => {
      Api.post(apiUrl + '/notary_import', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject(e.response.data)
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}