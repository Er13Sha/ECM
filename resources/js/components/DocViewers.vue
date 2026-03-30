<template>
    <div v-if="employees">
        <q-btn
            v-if="employees.length > 0"
            color="primary"
            icon="people"
            label="Ознакомленные"
            size="sm"
            push
            @click="dialog = true"/>

        <q-dialog v-model="dialog" transition-hide="rotate" transition-show="rotate">
            <q-card style="min-width: 800px">
                <q-card-section>
                    <q-markup-table dense flat separator="cell" wrap-cells>
                        <thead>
                        <tr>
                            <th class="text-left "><b>ФИО</b></th>
                            <th class="text-left "><b>Департамент</b></th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="em in employees">
                          <template v-if="em">
                            <td>{{ em.fullname ? em.fullname : '' }}</td>
                            <td>
                                <div class="text-caption" style="max-width: 300px">{{ em.department ? em.department.name : '' }}</div>
                            </td>
                          </template>
                        </tr>
                        </tbody>
                    </q-markup-table>
                </q-card-section>
            </q-card>
        </q-dialog>

    </div>
</template>

<script>
export default {
    props: ['employees'],

    data() {
        return{
            dialog: false,
        }
    }
}
</script>

<style scoped>

</style>
