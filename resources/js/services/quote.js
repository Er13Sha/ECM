import { apiUrl } from "../constants/config";
import Api from "../utils/api";

export function getQuoteList(params) {
    return new Promise((resolve, reject) => {
        emitter.emit('contentLoaded', true);
        Api.post(apiUrl + '/quote/list', params).then(response => {
            resolve(response.data)
            emitter.emit('contentLoaded', false);
        }).catch((e) => {
            reject('Ошибка при загрузке')
            emitter.emit('contentLoaded', false);
        })
    })
}
