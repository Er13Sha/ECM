import store from '@/store'
import Api from "@/utils/api";

store.subscribe((mutation) => {

    switch (mutation.type) {
        case 'auth/SET_TOKEN' :

            if (mutation.payload) {
                Api.defaults.headers.common['Authorization'] = `Bearer ${mutation.payload}`
                window.localStorage.setItem('token', mutation.payload)
            }else{
                Api.defaults.headers.common['Authorization'] = null
                window.localStorage.removeItem('token')
            }

            break;

        case 'auth/SET_USER' :

            if (mutation.payload) {
                window.localStorage.setItem('user', JSON.stringify(mutation.payload))
                if (mutation.payload.employee) {
                    window.localStorage.setItem('employee', JSON.stringify(mutation.payload.employee))
                }

            }else{
                window.localStorage.removeItem('user')
                window.localStorage.removeItem('employee')
            }

            break;
    }
})
