<template>
  <q-btn
      :loading="loading"
      color="primary"
      size="12px"
      label="Сгенерировать"
      icon="repeat"
      @click="generateData()"
  />
</template>

<script>
import { generateNotary } from "@/services/notary";

export default {
  props: ['id', 'region', 'contacts', 'notaryName', 'address'],

  data() {
    return{
      loading: false,
    }
  },

  methods: {
    async generateData(file) {
      this.loading = true
      try {
        const response = await generateNotary({
          id: this.id,
          region: this.region,
          contacts: this.contacts,
          address: this.address,
          notary_name: this.notaryName
        });
        this.$q.notify({
          color: 'green-4',
          textColor: 'white',
          icon: 'cloud_done',
          message: 'Сгенерирована'
        });
        this.$emitter.emit('NOTARY_UPDATE_EVENT')
        this.loading = false
      } catch (error) {
        this.loading = false
        this.$q.notify({
          color: 'red-5',
          textColor: 'white',
          icon: 'error',
          message: error.message
        });
      }
    }
  }
};
</script>
