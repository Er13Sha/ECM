<template>
    <q-form v-if="filters && filters.length > 0" id="main_filter" class="flex justify-between ">

        <div class="flex wrap q-mb-sm">
            <template v-for="(el, i) in filters" :key="i">


                <q-select
                    v-if="el === 'region'"
                    v-model="filter.region"
                    :options="regions"
                    option-label="title"
                    option-value="title"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Регион"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-select>
                <q-input
                    v-if="el === 'city'"
                    v-model="filter.city"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Город"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>

                <q-input
                    v-if="el === 'address'"
                    v-model="filter.address"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Адрес"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>
                <q-input
                    v-if="el === 'district'"
                    v-model="filter.district"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Район"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>
                <q-input
                    v-if="el === 'township'"
                    v-model="filter.township"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Поселок"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>
                <q-input
                    v-if="el === 'village'"
                    v-model="filter.village"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Село"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>


                <q-input
                    v-if="el === 'name'"
                    v-model="filter.name"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Наименование"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>

                <q-input
                    v-if="el === 'phone'"
                    v-model="filter.phone"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    label="Телефон"
                    prefix="+7"
                    style="width: 290px"
                    @clear="setFilter()"
                    @update:model-value="setFilter()"
                >
                </q-input>

                <q-input v-if="el === 'contract_id'" v-model="filter.contract_id" bottom-slots class="q-mr-sm q-mb-sm"
                         clearable
                         dense
                         filled label="Номер договора">
                </q-input>

                <q-select v-if="el === 'agency'" v-model="filter.agency" :loading="(agency_list.length === 0)"
                          :model-value="filter.agency"
                          :option-label="opt => opt.name"
                          :option-value="opt => opt.name"
                          :options="agency_list"
                          class="q-mr-sm q-mb-sm"
                          clearable
                          dense
                          filled
                          label="Орган утверждения"
                          options-cover
                          options-dense
                          style="width: 200px"
                          transition-hide="jump-up"
                          transition-show="jump-up"
                          @clear="setFilter()"
                          @update:model-value="setFilter()"
                />

                <q-select v-if="el === 'department'"
                          v-model="filter.department"
                          :loading="(departments.length === 0)" :model-value="filter.department" :option-label="'name'"
                          :option-value="'id'"
                          :options="options_department"
                          class="q-mr-sm q-mb-sm"
                          clearable
                          dense
                          fill-input
                          filled hide-selected input-debounce="0" label="Структурное подразделение" options-cover
                          options-dense
                          transition-hide="jump-up"
                          transition-show="jump-up" use-input @clear="setFilter()"
                          @filter="filterDepartment"
                          @update:model-value="setFilter()"
                >
                    <template v-slot:no-option>
                        <q-item>
                            <q-item-section class="text-grey">
                                No results
                            </q-item-section>
                        </q-item>
                    </template>
                </q-select>

                <q-select
                    v-if="el === 'employee'"
                    v-model="filter.employee"
                    :options="options_employee"
                    class="q-mr-sm q-mb-sm"
                    clearable
                    dense
                    filled
                    input-debounce="0"
                    label="Сотрудник"
                    option-label="fullname"
                    option-value="id"
                    options-cover
                    options-dense
                    transition-hide="jump-up"
                    transition-show="jump-up"
                    use-input
                    @clear="setFilter()"
                    @filter="filterEmployee"
                    @update:model-value="setFilter()"
                >
                    <template v-slot:no-option>
                        <q-item>
                            <q-item-section class="text-grey">
                                No results
                            </q-item-section>
                        </q-item>
                    </template>
                </q-select>

                <q-select v-if="el === 'profession'"
                          v-model="filter.profession"
                          :model-value="filter.profession" :option-label="'name'" :option-value="'id'"
                          :options="professions" class="q-mr-sm q-mb-sm" clearable dense fill-input
                          filled
                          hide-selected input-debounce="0"
                          label="Должность"
                          options-cover
                          options-dense
                          transition-hide="jump-up"
                          transition-show="jump-up"
                          use-input
                          @clear="setFilter()"
                          @update:model-value="setFilter()"
                >
                    <template v-slot:no-option>
                        <q-item>
                            <q-item-section class="text-grey">
                                No results
                            </q-item-section>
                        </q-item>
                    </template>
                </q-select>


                <q-select v-if="el === 'docs'"
                          v-model="filter.file_type"
                          :loading="(docs_type_list.length === 0)" :model-value="filter.file_type"
                          :option-label="'name'"
                          :option-value="'id'" :options="docs_type_list"
                          class="q-mr-sm q-mb-sm" clearable dense filled
                          input-debounce="0"
                          label="Тип ВНД"
                          options-cover
                          options-dense
                          style="width: 220px"
                          transition-hide="jump-up"
                          transition-show="jump-up"
                          use-input
                          @clear="setFilter()"
                          @update:model-value="setFilter()"
                >
                    <template v-slot:no-option>
                        <q-item>
                            <q-item-section class="text-grey">
                                Нет результатов
                            </q-item-section>
                        </q-item>
                    </template>
                </q-select>

                <q-select v-if="el === 'contragent'"
                          v-model="filter.contragent"
                          :options="contragents"
                          class="q-mr-sm q-mb-sm"
                          clearable
                          dense
                          filled
                          label="Контрагент"
                          option-label="name" option-value="id" options-cover
                          options-dense style="width: 200px;" transition-hide="jump-up" transition-show="jump-up"/>

                <q-input v-if="el === 'date_approve'"
                         v-model="filter.date_approve"
                         class="q-mr-sm q-mb-sm" clearable dense
                         filled
                         hint="Дата утверждения"
                         style="width: 180px;"
                         type="date"
                         @clear="setFilter()"
                         @update:model-value="setFilter()"
                />

                <q-input v-if="el === 'date_entry'"
                         v-model="filter.date_entry"
                         class="q-mr-sm q-mb-sm" clearable dense
                         filled
                         hint="Дата вступления в силу"
                         style="width: 170px;"
                         type="date"
                         @clear="setFilter()"
                         @update:model-value="setFilter()"
                />

                <q-input v-if="el === 'date_start'"
                         v-model="filter.date_start"
                         class="q-mr-sm q-mb-sm" clearable dense
                         filled
                         hint="Дата начало"
                         style="width: 170px" type="date"
                         @clear="setFilter()"
                         @update:model-value="setFilter()"
                />

                <q-input v-if="el === 'date_end'"
                         v-model="filter.date_end"
                         class="q-mr-sm q-mb-sm" clearable dense
                         filled
                         hint="Дата окончание"
                         style="width: 170px" type="date"
                         @clear="setFilter()"
                         @update:model-value="setFilter()"
                />

                <q-input v-if="el === 'date'"
                         v-model="filter.date"
                         class="q-mr-sm q-mb-sm" clearable dense
                         filled
                         hint="Дата"
                         style="width: 170px" type="date"
                         @clear="setFilter()"
                         @update:model-value="setFilter()"
                />

                <q-select v-if="el === 'expired'"
                          v-model="filter.expired"
                           :model-value="filter.expired"
                          :option-label="'name'"
                          :option-value="'id'"
                          :options="expired_select"
                          class="q-mr-sm q-mb-sm" clearable dense filled
                          input-debounce="0"
                          label="Утративший силу"
                          options-cover
                          options-dense
                          style="width: 220px"
                          transition-hide="jump-up"
                          transition-show="jump-up"
                          @clear="setFilter()"
                          @update:model-value="setFilter()"
                >
                    <template v-slot:no-option>
                        <q-item>
                            <q-item-section class="text-grey">
                                Нет результатов
                            </q-item-section>
                        </q-item>
                    </template>
                </q-select>

                <!--                <q-select v-if="el === 'group'" dense v-model="filter.group" :options="groups" hint="Группировка" style="width: 200px;"/>-->


            </template>

        </div>

        <div class="q-gutter-sm q-ml-md">
            <!-- <q-btn class="bg-success" text-color="white" size="18px" icon="check" push dense @click="setFilter()" style="letter-spacing: 1px"></q-btn>
            <q-btn class="bg-warning" text-color="white" size="18px" icon="close" push dense @click="resetFilter()" style="letter-spacing: 1px"></q-btn> -->
        </div>

    </q-form>
</template>

<script>

import API from '../utils/api'
import {getDepartments, getEmployeeNames, getProfessions} from '@/services/employee'
import {getContractAgents} from "@/services/contract";

export default {

    props: ['filters', 'getFilter'],

    data() {
        return {

            filterShow: false,
            employee_select: [],
            docs_type_list: [],

            departments: [],
            options_department: [],

            professions: [],

            employees: [],
            options_employee: [],

            agency_list: [],
            groups: ['дата', 'наименование'],
            contragents: [],
            regions: [],
            expired_select: [
                {
                    id: 0,
                    name: 'Нет'
                },
                {
                    id: 1,
                    name: 'Да'
                }
            ],

            position: 1,

            filter: {
                date_approve: '',
                date_start: '',
                date_end: '',
                date_entry: '',
                date: null,
                name: '',
                agency: '',
                contract_id: '',
                department: null,
                department_id: null,
                file_type_id: null,
                file_type: null,
                profession_id: null,
                contragent: null,
                group: 'дата',
                city: '',
                region: '',
                district: '',
                township: '',
                village: '',
                address: '',
                expired: {
                    id: 0,
                    name: 'Нет'
                }
            },
        }
    }
    ,

    methods: {

        toggleFilter() {
            this.filterShow = !this.filterShow
        },

        filterEmployee(val, update) {
            this.options_employee = this.employees
            if (val === '') {
                update(() => {
                    this.options_employee.value = this.employees
                })
                return
            }
            update(() => {
                const needle = val.toLowerCase()
                this.options_employee = this.employees.filter(v => v.fullname.toLowerCase().indexOf(needle) > -1)
            })
        },

        filterDepartment(val, update) {
            this.options_department = this.departments
            if (val === '') {
                update(() => {
                    this.options_department.value = this.departments
                })
                return
            }
            update(() => {
                const needle = val.toLowerCase()
                this.options_department = this.departments.filter(v => v.name.toLowerCase().indexOf(needle) > -1)
            })
        },

        async getEmployeeDepartments() {
            this.departments = await getDepartments()
        },

        async getEmployees() {
            this.employees = await getEmployeeNames()
            this.options_employee = this.employees

        },

        async getEmployeeProfessions() {
            this.professions = await getProfessions()
        },

        getAgency() {
            API.post('docs/agency/all').then(response => {
                this.agency_list = response.data
            })
        },

        getDocsType() {
            API.post('docs/type/all').then(response => {
                this.docs_type_list = response.data
            })
        },

        getNotaryRegions() {
            API.get('notary_regions').then(response => {
                this.regions = response.data
            })
        },

        setFilter() {

            let params = {}
            params.department_id = (this.filter.department) ? this.filter.department.id : null
            params.profession_id = (this.filter.profession) ? this.filter.profession.id : null
            params.file_type_id = (this.filter.file_type) ? this.filter.file_type.id : null
            params.employee_id = (this.filter.employee) ? this.filter.employee.id : null
            params.agency = (this.filter.agency) ? this.filter.agency.name : null
            params.date = (this.filter.date) ? this.filter.date : null
            params.contract_id = (this.filter.contract_id) ? this.filter.contract_id : ''
            params.name = (this.filter.name) ? this.filter.name : ''
            params.phone = (this.filter.phone) ? this.filter.phone : ''
            params.date_start = (this.filter.date_start) ? this.filter.date_start : null
            params.date_end = (this.filter.date_end) ? this.filter.date_end : null
            params.date_entry = (this.filter.date_entry) ? this.filter.date_entry : null
            params.contragent = (this.filter.contragent) ? this.filter.contragent.id : null
            params.date_approve = (this.filter.date_approve) ? this.filter.date_approve : null
            params.city = this.filter.city ? this.filter.city : null
            params.region = this.filter.region ? this.filter.region.title : null
            params.district = this.filter.district ? this.filter.district : null
            params.township = this.filter.township ? this.filter.township : null
            params.village = this.filter.village ? this.filter.village : null
            params.address = this.filter.address ? this.filter.address : null
            params.expired = this.filter.expired ? this.filter.expired.id : null

            this.$emitter.emit("main_filter_event", params);
            this.getFilter(params)
        },

        resetFilter() {
            this.filter = {}
            this.$emitter.emit("main_filter_event", this.filter);
        },

        getContractAgent() {
            getContractAgents().then(res => {
                this.contragents = res
            })
        }

    },

    created() {
        this.getAgency()
        this.getDocsType()
        this.getEmployeeDepartments()
        this.getEmployeeProfessions()
        this.getEmployees()
        this.getContractAgent()
        this.getNotaryRegions()
    },

    mounted() {
        this.$emitter.on('NOTARY_UPDATE_EVENT', () => {
            this.getNotaryRegions()
        })
    }

}
</script>
