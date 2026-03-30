<template>
  <input
      ref="fileInput"
      accept=".xlsx, .xls"
      style="display: none"
      type="file"
      @change="handleFileChange"
  />
  <q-btn
      :loading="loading"
      color="primary"
      icon="file_upload"
      label="Загрузить файл"
      @click="triggerFileInput"
  />
</template>

<script>
import { importNotaryFile } from "@/services/notary";

export default {
  props: ['getImport'],
  data() {
    return{
      loading: false,
    }
  },

  methods: {
    triggerFileInput() {
      this.$refs.fileInput.click();
    },
    handleFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        this.uploadFile(file);
      }
    },
    async uploadFile(file) {
      this.loading = true
      try {
        const response = await importNotaryFile({file: file});
        this.getImport(response.data)
        this.$q.notify({
          color: 'green-4',
          textColor: 'white',
          icon: 'cloud_done',
          message: 'Файл успешно загружен'
        });
        this.$emitter.emit('NOTARY_UPDATE_EVENT')
        this.loading = false
      } catch (error) {
        this.loading = false
        this.$q.notify({
          color: 'red-5',
          textColor: 'white',
          icon: 'error',
          message: 'Ошибка загрузки файла'
        });
      }finally {
        file = null
      }
    }
  }
};
</script>
