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
import {generateFullCycle} from "@/services/full-cycle";

export default {
    props: ['id', 'companyName', 'wasteType', 'reportId', 'reportRange', 'pozId', 'pozDt', 'weight'],

    data() {
        return {
            loading: false,
        }
    },

    methods: {
        async generateData(file) {
            this.loading = true
            try {
                const response = await generateFullCycle({
                    id: this.id,
                    companyName: this.companyName,
                    wasteType: this.wasteType,
                    reportId: this.reportId,
                    reportRange: this.reportRange,
                    pozId: this.pozId,
                    pozDt: this.pozDt,
                    weight: this.weight,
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
