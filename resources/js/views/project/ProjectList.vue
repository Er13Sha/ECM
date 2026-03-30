<template>

    <div class="list-actions text-right" v-if="access.create">
        <div class="q-pa-md q-gutter-sm">
            <q-btn round color="primary" icon="add" @click="addItem()"/>
        </div>
    </div>

    <q-markup-table flat bordered :wrap-cells="true">
        <thead>
        <tr>
            <th class="text-left" v-for="column in columns"><span class="text-subtitle2"> {{ column }}</span></th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="item in items">
            <td class="text-left">
                <q-btn color="primary" icon="edit" round size="xs" @click="showItemDialog(item.id)" class="q-mr-md" v-if="access.update"/>
                <router-link :to="'/project/' + item.id + '/detail'" v-if="access.show">
                    {{ item.name }}
                </router-link>
            </td>
            <td class="text-left">
                <q-chip>{{ (item.status) ? item.status.name : '' }}</q-chip>
            </td>
            <td class="text-left">
                {{ (item.employee) ? item.employee.lastname + ' ' + item.employee.firstname : '' }}
            </td>
<!--            <td class="text-left">-->
<!--                <q-select :options="item.employees" :option-label="item => item.lastname + ' ' + item.firstname"-->
<!--                          label="Участники" filled map-options dense multiple v-model="item.employees"/>-->
<!--            </td>-->
        </tr>
        </tbody>
    </q-markup-table>

<q-dialog v-model="projectDialog">
    <project-form :id="project_id"/>
</q-dialog>
</template>

<script>
import {getProjectList} from "@/services/project";
import ProjectForm from "@/views/project/ProjectForm.vue";
import contentAccess from "@/utils/access";

export default {
    components: {ProjectForm},
    data() {
        return {
            columns: ['Наименование', 'Статус', 'Постановщик'],
            items: [],
            projectDialog: false,
            project_id: null,
            access: {
                create: contentAccess('project', 'create'),
                update: contentAccess('project', 'update'),
                show: contentAccess('project', 'show'),

            }
        }
    },

    methods: {

        getList() {
            getProjectList().then((res) => {
                this.items = res
            })
        },

        showItemDialog(id) {
            this.project_id = id
            this.projectDialog = true
        },

        addItem(){
            this.projectDialog = true
        }

    },

    created() {
        this.getList()
    },

    mounted(){
        this.$emitter.on('project_form_dialog', () =>{
            this.projectDialog = false
            this.getList()
        })
    }
}
</script>

<style scoped>

</style>
