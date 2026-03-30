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
import { importFullCycleFile } from "@/services/full-cycle";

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
        const response = await importFullCycleFile({file: file});
        this.getImport(response.data)
        this.$q.notify({
          color: 'green-4',
          textColor: 'white',
          icon: 'cloud_done',
          message: 'Файл успешно загружен'
        });
        this.$emitter.emit('NOTARY_UPDATE_EVENT')
      } catch (error) {
        this.$q.notify({
          color: 'red-5',
          textColor: 'white',
          icon: 'error',
          message: 'Ошибка загрузки файла'
        });
      }finally {
          this.loading = false;
        file = null
          if (this.$refs.fileInput) {
              this.$refs.fileInput.value = '';
          }
      }
    }
  }
};
</script>
