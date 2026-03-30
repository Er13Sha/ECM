<template>
    <div class="q-gutter-sm row">

        <project-chat :id="id" class="col col-md-8"/>

        <q-card class="col">
            <q-card-section>

                <div>
                    <div class="text-body1">{{ item.name }}</div>
                    <div class="text-subtitle2">{{ item.description }}</div>
                </div>
                <br>
                <div class="q-gutter-sm">
                    <div class="text-body1">
                        <span>Участники <q-btn flat icon="add" size="sm" dense round color="white" class="bg-primary"
                                               @click="addEmployee()"/></span>
                    </div>
                    <div class="row justify-between" v-for="el in item.employees">

                        <q-chip>{{ el.lastname }} {{ el.firstname }}
                            {{ (el.middlename) ? el.middlename : '' }}
                        </q-chip>

                        <div>
<!--                            <q-icon name="message" color="primary" size="18px" class="q-mr-sm cursor-pointer"/>-->
                            <q-icon name="delete" color="red" size="16px" class="cursor-pointer">

                                <q-menu class="bg-red text-white" anchor="center middle"
                                        self="center middle">
                                    <q-list>
                                        <q-item clickable v-close-popup>
                                            <q-item-section @click="removeEmployee(el.id)">Удалить</q-item-section>
                                        </q-item>
                                    </q-list>
                                </q-menu>

                            </q-icon>

                        </div>

                    </div>
                </div>


                <div class="q-gutter-sm q-mt-md" v-if="item.files && item.files.length > 0">
                    <div class="text-body1"><span>Прикрепленные файлы</span></div>
                    <div class="row justify-between" v-for="(el, index) in item.files" :key="index">
                        <a :href="el.file" target="_blank" download>
                            <q-badge class="q-mt-sm">
                                <q-icon name="description" size="sm"/>
                                {{ el.name }} | {{ $moment(el.date).format('YYYY-MM-DD HH:mm') }}
                            </q-badge>
                        </a>
                    </div>
                </div>
            </q-card-section>
        </q-card>

    </div>


    <q-dialog v-model="addEmployeeDialog">
        <q-card style="width: 600px; max-width: 80vw;">

            <q-card-section class="row items-center q-pb-none">
                <div class="text-h6">Добавить участника</div>
                <q-space/>
                <q-btn icon="close" flat round dense v-close-popup/>
            </q-card-section>

            <q-card-section style="max-height: 70vh" class="scroll">
                <select-employee v-model="employees" multiple map-actions label="Сотрудники"/>
            </q-card-section>

            <q-card-section>
                <q-banner inline-actions class="text-white bg-red" id="main_banner" v-if="showBanner">
                    <div v-for="error in errors">
                        <template v-if="error.length >0">
                            <span v-for="e in error">{{ e }}</span>
                        </template>
                        <span v-else>{{ error }}</span>
                    </div>
                </q-banner>
            </q-card-section>

            <q-card-actions>
                <q-space/>
                <q-btn label="Сохранить" color="primary" @click="storeEmployee"/>
            </q-card-actions>
        </q-card>
    </q-dialog>

</template>

<script>
import ProjectChat from "@/components/chats/ProjectChat.vue";
import {getProject, storeProjectEmployee, removeProjectEmployee} from "@/services/project";
import SelectEmployee from '@/components/form_components/SelectEmployee.vue'

export default {

    props: ['id'],

    components: {
        ProjectChat,
        SelectEmployee
    },

    data() {
        return {
            employees: [],
            item: {},
            addEmployeeDialog: false,
            errors: [],
            showBanner: false,
        }
    },

    methods: {
        getData() {
            getProject(this.id).then((res) => {
                this.item = res
            })
        },

        addEmployee() {
            this.addEmployeeDialog = true
        },

        removeEmployee(id) {
            removeProjectEmployee({employee_id: id}).then(() => {
                this.getData()
            })
        },

        storeEmployee() {
            this.showBanner = false
            let project_employees = []
            if (this.employees && this.employees.length > 0) {
                project_employees = this.employees.map(el => el.id)
            }
            let params = {
                project_id: this.item.id,
                employees: JSON.stringify(project_employees)
            }

            storeProjectEmployee(params).then((res) => {
                this.addEmployeeDialog = false
                this.getData()
                if (res.message.length > 0) {
                    this.showBanner = true
                    this.errors = [res.message[1]]
                }
            }).catch(err => {
                this.errors = err
                this.showBanner = true
            })
        }
    },

    created() {
        this.getData()
    }

}
</script>

<style scoped>

</style>
