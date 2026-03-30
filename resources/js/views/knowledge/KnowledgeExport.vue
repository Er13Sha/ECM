<template>
  <q-btn :loading="loading" color="positive" icon="download" label="Экспорт" rounded size="12px" @click="exportData"/>
</template>

<script>
import FileDownload from "js-file-download";
import Api from '@/utils/api.js'

export default {

  data() {
    return {
      loading: false,
      params: {
        type: 'informed'
      }
    }
  },

  methods: {
    exportData() {
      this.loading = true

      Api.get('export/knowledge/not_viewed', {
        params: this.params,
        responseType: 'arraybuffer'
      }).then(response => {
        FileDownload(response.data, 'Список.xlsx')
      }).finally(() => {
        this.loading = false
      })
    }
  }
}
</script>

<style scoped>

</style>