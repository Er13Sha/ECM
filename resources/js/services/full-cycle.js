import { apiUrl } from "../constants/config";
import Api from "../utils/api";

export function getFullCycleItems(params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/full_cycle', params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}
export function getAllFullCycleItems(params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/full_cycle_all', params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}


export function getFullCycleGenerateItems(params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/full_cycle_generate', params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}


export function generateFullCycle(params) {
   return new Promise((resolve, reject) => {
      Api.post(apiUrl + '/full_cycle_generate', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject(e.response.data)
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}

export function getFullCycleItem(id, params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.get(apiUrl + '/full_cycle/'+ id, params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}

export function deleteFullCycle(id, params) {
   return new Promise((resolve, reject) => {
      emitter.emit('contentLoaded', true);
      Api.delete(apiUrl + '/full_cycle/'+ id, params).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject('Ошибка при загрузке')
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}

export function importFullCycleFile(params) {
   return new Promise((resolve, reject) => {
      Api.post(apiUrl + '/full_cycle_import', params, {headers: {'Content-Type': 'multipart/form-data'}}).then(response => {
         resolve(response.data)
      }).catch((e) => {
         reject(e.response.data)
      }).finally(() => {
         emitter.emit('contentLoaded', false);
      })
   })
}
