<template>
    <q-card style="min-width: 100%" v-if="values.length > 0">
        <q-card-section style="max-width: 960px;">
            <span v-html="item.description"></span>

            <q-btn
                v-if="(item.department_id === user.employee.department.id || permissions.includes('create_polling'))"
                class="q-mt-md" color="primary" label="Результаты"
                @click="showTotalResult"/>

            <q-separator class="q-my-md"/>
        </q-card-section>

        <q-card-section v-if="!resultShow">
            <div v-for="(variant, index) in values" :key="index" class="q-mb-xl " style="max-width: 960px">
                <div class="text-subtitle1 q-mb-sm q-ml-sm"><span v-html="variant.title" /></div>
                <div v-for="(value, index2) in variant.selected" :key="index2" class="flex">
                    <q-checkbox :key="index2" v-model="value.checked">
                        <span v-html="value.name"/>
                    </q-checkbox>
                    <q-input v-model="value.inputText" style="width: 900px" dense  placeholder="Введите ваше предложение" v-if="value.input === true" @click="value.checked = true"/>
                </div>
            </div>

            <q-btn color="primary" label="Отправить" @click="submitForm"/>
        </q-card-section>

        <q-card-section v-if="submitted">
            <div class="text-h6">Ваши выбранные ценности:</div>
            <q-list bordered>
                <q-item v-for="value in selectedValues" :key="value">
                    <q-item-section v-html="value"></q-item-section>
                </q-item>
            </q-list>
        </q-card-section>
    </q-card>

    <q-dialog v-model="resultDialog">
        <q-card style="width: 100%; max-width: 800px;">
            <q-card-section>
                <div class="flex justify-between q-mb-md">
                <div class="text-subtitle1">Результаты</div>
                <q-btn color="green-5" icon="file_download" size="12px" @click="exportData">Экспорт</q-btn>
                </div>
                <div v-if="findResult.length > 1">
                    <template v-for="text in findResult">
                        {{ text }}
                        <br>
                    </template>
                </div>
                <q-markup-table class="resultTable" dense flat separator="cell" wrap-cells ref="table1">
                    <tbody>
                    <tr v-for="(el, index) in item.result" :key="index">
                        <template v-if="el.employee">
                            <td>
                                {{ index + 1 }}) {{ el.employee.fullname }}
                            </td>
                            <td>
                        <span style="font-size: 12px">{{
                                (el.employee.department) ? el.employee.department.name : ''
                            }}: </span>
                            </td>
                            <td>
                            <span v-if="el.data">
                              <span v-for="(res, r) in JSON.parse(el.data)" :key="r">
                                  <b>{{ r + 1 }}) </b> <span v-html="res.title" v-if="res"> </span>: <div>
                                  <template v-if="res.selected.length > 0 && Array.isArray(res.selected)" v-for="(text, index2) in res.selected">
                                      - <span v-html="text" />
                                      <br>
                                  </template>
                              </div><br>
                              </span>
                            </span>
                                <b v-else> - </b>
                            </td>

                            <td>
                                {{ el.created_at }}
                            </td>
                        </template>
                    </tr>
                    </tbody>
                </q-markup-table>
            </q-card-section>
        </q-card>
    </q-dialog>


    <q-dialog v-if="resultShow" v-model="showResultDialog">
        <q-card>
            <q-card-section>
                <div class="text-body1">
                    <span class="q-mr-sm text-green">Вы проголосовали</span>
                </div>
            </q-card-section>

            <q-card-actions align="right">
                <q-btn v-close-popup color="primary" flat label="OK"/>
            </q-card-actions>
        </q-card>
    </q-dialog>

</template>

<script>
import {storePollingChoice} from "@/services/polling";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';
import * as XLSX from 'xlsx';
export default {
    props: ['item', 'id'],

    data() {
        return {
            resultDialog: false,
            resultShow: false,
            showResultDialog: true,
            findResult: [],
            selected_values: [],
            values: this.item ? JSON.parse(this.item.options) : [],
            submitted: false
        };
    },
    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user);
        },
    },
    methods: {

         autoWidth(worksheet, minWidth = 10, maxWidth = 20) {
            worksheet['!cols'] = worksheet['!cols'] || [];
            const colWidths = [];
            for (const key in worksheet) {
                if (Object.prototype.hasOwnProperty.call(worksheet, key) && key[0] !== '!') {
                    const col = key.replace(/[0-9]/g, '');
                    const colIndex = XLSX.utils.decode_col(col);
                    const cell = worksheet[key];
                    let width = ('' + cell.v).length;
                    width = Math.max(minWidth, width);
                    width = Math.min(maxWidth, width); // Применяем ограничение максимальной ширины
                    colWidths[colIndex] = Math.max(colWidths[colIndex] || 0, width);
                }
            }
            colWidths.forEach((width, i) => {
                worksheet['!cols'][i] = { width };
            });
        },

        exportData() {
            const rows = this.$refs.table1.$el.querySelectorAll('tr');
            const data = Array.from(rows).map(row => {
                return Array.from(row.querySelectorAll('td, th')).map(cell => cell.innerText);
            });

            const ws = XLSX.utils.aoa_to_sheet(data);
            this.autoWidth(ws, 20, 80)
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
            XLSX.writeFile(wb, 'exported_table.xlsx');
        },

        showTotalResult() {
            this.findResult = []
            this.resultDialog = true
            let self = this
            setTimeout(() => {
                self.displayFrequency()
            }, 1000)
        },

        submitForm() {
            this.values.map(el => {
                if(el.selected.length > 0){
                    this.selected_values.push({
                        title: el.title,
                        selected: el.selected.filter(value => value.checked).map((value) => {
                            if(value.input){
                                return value.inputText
                            }else{
                                return value.name
                            }
                        }),
                    })
                }
            })

            storePollingChoice({
                data: JSON.stringify(this.selected_values),
                polling_id: parseInt(this.id)
            }).then(() => {
                this.selected_values = []
                this.$emitter.emit('PollingChoiceStore')
                this.resultShow = true
            })
        },

        getData() {
            if (this.item) {
                if (this.item.selected) {
                    this.resultShow = true
                }
            }
        }
    },

    created() {
        this.getData()
    }
};
</script>
