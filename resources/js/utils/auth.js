import Api from '@/utils/api'

export default  {

    async getUser() {
        const response = await Api.post('user')
        return response.data
    }
}
