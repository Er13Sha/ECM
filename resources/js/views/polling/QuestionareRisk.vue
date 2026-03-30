<template>
    <q-page class="q-pa-md">
        <q-card flat bordered class="q-pa-md" style="width: 1240px">
            <q-card-section>
                <div id="print">
                    <div class="text-subtitle1 q-mb-md"><b v-html="item.description"></b></div>

                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    1. Как Вы оцениваете уровень стратегических рисков (влияние на цели и вероятность
                                    реализации) Общества? В пустые ячейки напишите какие риски вы идентифицируете и как
                                    вы
                                    их
                                    оцениваете.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    (по 5-ти бальной шкале, где 1 - минимальный уровень риска) отметить выбранный балл
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    С. Стратегические риски
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>
                    <div style="border:1px solid #f1f1f1;margin-top: -1px">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr v-for="(question, index) in questions1" :key="index" class="q-mb-md">
                                <td style="width: 240px;" class="text-body2">
                                    <span v-if="question.edit">
                                        <template v-if="!isCompleted">
                                        <q-input type="textarea"
                                                 label="С6 - Пустое поле для нового риска"
                                                 v-model="question.custom_text" :readonly="isCompleted"/>
                                        </template>
                                        <template v-else>{{ question.custom_text }}</template>
                                    </span>
                                    <span v-else>{{ question.text }}</span>
                                </td>
                                <td>
                                    <div class="q-mb-sm q-mt-xs">
                                        <p><strong>Вероятность</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`probability-${option}`"
                                                v-model="answers1[index].probability"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                    <div class="q-mb-sm">
                                        <p><strong>Влияние</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`impact-${option}`"
                                                v-model="answers1[index].impact"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>


                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    2. Как Вы оцениваете уровень экологических рисков (влияние на цели и вероятность
                                    реализации) Общества? В пустые ячейки напишите какие риски вы идентифицируете и как
                                    вы
                                    их оцениваете.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    Э. Экологические риски
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>
                    <div style="border:1px solid #f1f1f1;margin-top: -1px">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr v-for="(question, index) in questions2" :key="index" class="q-mb-md">
                                <td style="width: 240px;" class="text-body2">
                               <span v-if="question.edit">
                                                                         <template v-if="!isCompleted">
                                        <q-input type="textarea"
                                                 label="Э4 -Пустое поле для нового риска"
                                                 v-model="question.custom_text" :readonly="isCompleted"/>
                                        </template>
                                        <template v-else>{{ question.custom_text }}</template>
                                    </span>
                                    <span v-else>{{ question.text }}</span>
                                </td>
                                <td>
                                    <div class="q-mb-sm q-mt-xs">
                                        <p><strong>Вероятность</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`probability-${option}`"
                                                v-model="answers2[index].probability"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                    <div class="q-mb-sm">
                                        <p><strong>Влияние</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`impact-${option}`"
                                                v-model="answers2[index].impact"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>

                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    3. Как Вы оцениваете уровень финансовых рисков (влияние на цели и вероятность
                                    реализации) Общества? В пустые ячейки напишите какие риски вы идентифицируете и как
                                    вы
                                    их оцениваете.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    Ф. Финансовые риски
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>
                    <div style="border:1px solid #f1f1f1;margin-top: -1px">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr v-for="(question, index) in questions3" :key="index" class="q-mb-md">
                                <td style="width: 240px;" class="text-body2">
                                   <span v-if="question.edit">
                                   <template v-if="!isCompleted">
                                       <q-input type="textarea"
                                                label="Ф5 - Пустое поле для нового риска"
                                                v-model="question.custom_text" :readonly="isCompleted"/>
                                        </template>
                                        <template v-else>{{ question.custom_text }}</template>
                                    </span>
                                    <span v-else>{{ question.text }}</span>
                                </td>
                                <td>
                                    <div class="q-mb-sm q-mt-xs">
                                        <p><strong>Вероятность</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`probability-${option}`"
                                                v-model="answers3[index].probability"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                    <div class="q-mb-sm">
                                        <p><strong>Влияние</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`impact-${option}`"
                                                v-model="answers3[index].impact"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>

                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    4. Как Вы оцениваете уровень операционных рисков (влияние на цели и вероятность
                                    реализации) Общества?
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    (по 5-ти бальной шкале, где 1 - минимальный уровень риска)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    О. Операционные риски
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>
                    <div style="border:1px solid #f1f1f1;margin-top: -1px">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr v-for="(question, index) in questions4" :key="index" class="q-mb-md">
                                <td style="width: 240px;" class="text-body2">
                                  <span v-if="question.edit">
                                        <template v-if="!isCompleted">
                                         <q-input type="textarea"
                                                  label="О10 - Пустое поле для нового риска"
                                                  v-model="question.custom_text" :readonly="isCompleted"/>
                                        </template>
                                        <template v-else>{{ question.custom_text }}</template>
                                    </span>
                                    <span v-else>{{ question.text }}</span>
                                </td>
                                <td>
                                    <div class="q-mb-sm q-mt-xs">
                                        <p><strong>Вероятность</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`probability-${option}`"
                                                v-model="answers4[index].probability"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                    <div class="q-mb-sm">
                                        <p><strong>Влияние</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`impact-${option}`"
                                                v-model="answers4[index].impact"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>

                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    5. Как Вы оцениваете уровень правовых рисков (влияние на цели и вероятность
                                    реализации)
                                    Общества?
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    (по 5-ти бальной шкале, где 1 - минимальный уровень риска)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    П1. Правовые риски
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>
                    <div style="border:1px solid #f1f1f1;margin-top: -1px">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr v-for="(question, index) in questions5" :key="index" class="q-mb-md">
                                <td style="width: 240px;" class="text-body2">
                                     <span v-if="question.edit">
                                     <template v-if="!isCompleted">
                                          <q-input type="textarea" label="П4 -Пустое поле для нового риска"
                                                   v-model="question.custom_text" :readonly="isCompleted"/>
                                        </template>
                                        <template v-else>{{ question.custom_text }}</template>
                                    </span>
                                    <span v-else>{{ question.text }}</span>
                                </td>
                                <td>
                                    <div class="q-mb-sm q-mt-xs">
                                        <p><strong>Вероятность</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`probability-${option}`"
                                                v-model="answers5[index].probability"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                    <div class="q-mb-sm">
                                        <p><strong>Влияние</strong></p>
                                        <div class="row q-gutter-md">
                                            <q-radio
                                                v-for="option in question.options"
                                                :key="`impact-${option}`"
                                                v-model="answers5[index].impact"
                                                :val="option"
                                                :label="option.toString()"
                                                color="primary"
                                                keep-color
                                                class="q-ma-xs"
                                                inline
                                                :disable="isCompleted"
                                            />
                                        </div>
                                    </div>
                                </td>

                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>

                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    6. Какие мероприятия по управлению рисками Вы бы предложили?
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                        <div class="q-pa-sm">
                            <q-input label="Варианты" type="textarea" v-model="comment" :readonly="isCompleted"/>
                        </div>
                    </div>

                    <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                        <q-markup-table dense flat wrap-cells separator="cell">
                            <tbody>
                            <tr>
                                <td>
                                    {{
                                        (user.employee && user.employee.department) ? user.employee.department.name : ''
                                    }}
                                </td>
                                <td>
                                    {{
                                        (user.employee && user.employee.profession) ? user.employee.profession.name : ''
                                    }}
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    {{
                                        (user.employee) ? (user.employee.lastname + ' ' + user.employee.firstname + ' ' + user.employee.middlename) : ''
                                    }}
                                </td>
                            </tr>
                            </tbody>
                        </q-markup-table>
                    </div>
                </div>
            </q-card-section>
            <q-card-actions class="d-flex justify-between">
                <q-btn type="submit" label="Отправить ответы" color="primary" class="q-mt-lg" @click="saveAnswers"
                       v-if="!isCompleted"/>
                <q-btn label="Печать" color="primary" class="q-mt-lg" @click="printSurvey" v-if="isCompleted"/>
            </q-card-actions>
        </q-card>


        <q-card v-if="allResults.length > 0 && (user.employee.department_id === 31 || user.employee.id === 1)"
                class="q-mt-md" flat>
            <q-card-section>
                <div class="text-subtitle2">Все результаты сотрудников</div>
                <q-list bordered separator>
                    <q-expansion-item
                        expand-separator
                        v-for="(result, index) in allResults" :key="index"
                    >
                        <template v-slot:header>
                            <q-item-section class="text-subtitle2">
                                <template v-if="result.employee">
                                    <strong> {{ index + 1 }}) {{
                                            result.employee.fullname
                                        }}</strong>
                                </template>
                            </q-item-section>
                        </template>
                        <q-item-section>
                            <q-card flat bordered class="q-pa-md" style="width: 1240px">
                                <q-card-section>
                                    <div id="print">
                                        <div class="text-subtitle1 q-mb-md"><b v-html="item.description"></b></div>

                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        1. Как Вы оцениваете уровень стратегических рисков (влияние на
                                                        цели и вероятность
                                                        реализации) Общества? В пустые ячейки напишите какие риски вы
                                                        идентифицируете и как
                                                        вы
                                                        их
                                                        оцениваете.
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        (по 5-ти бальной шкале, где 1 - минимальный уровень риска)
                                                        отметить выбранный балл
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        С. Стратегические риски
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>
                                        <div style="border:1px solid #f1f1f1;margin-top: -1px">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr v-for="(question, index) in result.res.questions1" :key="index"
                                                    class="q-mb-md">
                                                    <td style="width: 240px;" class="text-body2">
                                                        <template v-if="question.custom_text">{{
                                                                question.custom_text
                                                            }}
                                                        </template>
                                                        <span v-else>{{ question.text }}</span>
                                                    </td>
                                                    <td>
                                                        <div class="q-mb-sm q-mt-xs">
                                                            <p><strong>Вероятность</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`probability-${option}`"
                                                                    v-model="result.res.answers1[index].probability"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div class="q-mb-sm">
                                                            <p><strong>Влияние</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`impact-${option}`"
                                                                    v-model="result.res.answers1[index].impact"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>


                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        2. Как Вы оцениваете уровень экологических рисков (влияние на
                                                        цели и вероятность
                                                        реализации) Общества? В пустые ячейки напишите какие риски вы
                                                        идентифицируете и как
                                                        вы
                                                        их оцениваете.
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        Э. Экологические риски
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>
                                        <div style="border:1px solid #f1f1f1;margin-top: -1px">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr v-for="(question, index) in result.res.questions2" :key="index"
                                                    class="q-mb-md">
                                                    <td style="width: 240px;" class="text-body2">
                                                        <template v-if="question.custom_text">{{
                                                                question.custom_text
                                                            }}
                                                        </template>
                                                        <span v-else>{{ question.text }}</span>
                                                    </td>
                                                    <td>
                                                        <div class="q-mb-sm q-mt-xs">
                                                            <p><strong>Вероятность</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`probability-${option}`"
                                                                    v-model="result.res.answers2[index].probability"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div class="q-mb-sm">
                                                            <p><strong>Влияние</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`impact-${option}`"
                                                                    v-model="result.res.answers2[index].impact"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>

                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        3. Как Вы оцениваете уровень финансовых рисков (влияние на цели
                                                        и вероятность
                                                        реализации) Общества? В пустые ячейки напишите какие риски вы
                                                        идентифицируете и как
                                                        вы
                                                        их оцениваете.
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        Ф. Финансовые риски
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>
                                        <div style="border:1px solid #f1f1f1;margin-top: -1px">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr v-for="(question, index) in result.res.questions3" :key="index"
                                                    class="q-mb-md">
                                                    <td style="width: 240px;" class="text-body2">
                                                        <template v-if="question.custom_text">{{
                                                                question.custom_text
                                                            }}
                                                        </template>
                                                        <span v-else>{{ question.text }}</span>
                                                    </td>
                                                    <td>
                                                        <div class="q-mb-sm q-mt-xs">
                                                            <p><strong>Вероятность</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`probability-${option}`"
                                                                    v-model="result.res.answers3[index].probability"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div class="q-mb-sm">
                                                            <p><strong>Влияние</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`impact-${option}`"
                                                                    v-model="result.res.answers3[index].impact"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>

                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        4. Как Вы оцениваете уровень операционных рисков (влияние на
                                                        цели и вероятность
                                                        реализации) Общества?
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        (по 5-ти бальной шкале, где 1 - минимальный уровень риска)
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        О. Операционные риски
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>
                                        <div style="border:1px solid #f1f1f1;margin-top: -1px">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr v-for="(question, index) in result.res.questions4" :key="index"
                                                    class="q-mb-md">
                                                    <td style="width: 240px;" class="text-body2">
                                                        <template v-if="question.custom_text">{{
                                                                question.custom_text
                                                            }}
                                                        </template>
                                                        <span v-else>{{ question.text }}</span>
                                                    </td>
                                                    <td>
                                                        <div class="q-mb-sm q-mt-xs">
                                                            <p><strong>Вероятность</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`probability-${option}`"
                                                                    v-model="result.res.answers4[index].probability"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div class="q-mb-sm">
                                                            <p><strong>Влияние</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`impact-${option}`"
                                                                    v-model="result.res.answers4[index].impact"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>

                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        5. Как Вы оцениваете уровень правовых рисков (влияние на цели и
                                                        вероятность
                                                        реализации)
                                                        Общества?
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        (по 5-ти бальной шкале, где 1 - минимальный уровень риска)
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        П1. Правовые риски
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>
                                        <div style="border:1px solid #f1f1f1;margin-top: -1px">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr v-for="(question, index) in result.res.questions5" :key="index"
                                                    class="q-mb-md">
                                                    <td style="width: 240px;" class="text-body2">
                                                        <template v-if="question.custom_text">{{
                                                                question.custom_text
                                                            }}
                                                        </template>
                                                        <span v-else>{{ question.text }}</span>
                                                    </td>
                                                    <td>
                                                        <div class="q-mb-sm q-mt-xs">
                                                            <p><strong>Вероятность</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`probability-${option}`"
                                                                    v-model="result.res.answers5[index].probability"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div class="q-mb-sm">
                                                            <p><strong>Влияние</strong></p>
                                                            <div class="row q-gutter-md">
                                                                <q-radio
                                                                    v-for="option in question.options"
                                                                    :key="`impact-${option}`"
                                                                    v-model="result.res.answers5[index].impact"
                                                                    :val="option"
                                                                    :label="option.toString()"
                                                                    color="primary"
                                                                    keep-color
                                                                    class="q-ma-xs"
                                                                    inline
                                                                    :disable="true"
                                                                    :readonly="true"

                                                                />
                                                            </div>
                                                        </div>
                                                    </td>

                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>


                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        6. Какие мероприятия по управлению рисками Вы бы предложили?
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                            <div class="q-pa-sm">
                                                <q-input type="textarea" v-model="result.res.comment" readonly/>
                                            </div>
                                        </div>

                                        <div style="border:1px solid #f1f1f1" class="text-subtitle1 text-weight-bold">
                                            <q-markup-table dense flat wrap-cells separator="cell">
                                                <tbody>
                                                <tr>
                                                    <td>
                                                        {{
                                                            (result.employee.department) ? result.employee.department.name : ''
                                                        }}
                                                    </td>
                                                    <td>
                                                        {{
                                                            (result.employee && result.employee.profession) ? result.employee.profession.name : ''
                                                        }}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        {{
                                                            (result.employee) ? (result.employee.lastname + ' ' + result.employee.firstname + ' ' + (result.employee.middlename ? result.employee.middlename : '')) : ''
                                                        }}
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </q-markup-table>
                                        </div>
                                    </div>
                                </q-card-section>
                                <q-card-actions class="d-flex justify-between">
                                    <q-btn type="submit" label="Отправить ответы" color="primary" class="q-mt-lg"
                                           @click="saveAnswers"
                                           v-if="!isCompleted"/>
                                    <q-btn label="Печать" color="primary" class="q-mt-lg" @click="printSurvey"
                                           v-if="isCompleted"/>
                                </q-card-actions>
                            </q-card>
                        </q-item-section>
                    </q-expansion-item>
                </q-list>
            </q-card-section>
        </q-card>

    </q-page>
</template>

<script>
import {mapGetters} from "vuex";
import {getPollingData, storePollingChoice} from "@/services/polling";

export default {
    props: ['item', 'id'],
    data() {
        return {
            questions1: [
                {
                    edit: false,
                    text: 'С2 - Риски неэффективного корпоративного управления?',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'С3 - Репутационные риски',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'С4 - Несвоевременное исполнение обязательств Общества по стимулированию производства ТС/ССХТ в РК',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'С2 - Риски неэффективного корпоративного управления?',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'С5 - Риски процесса организации утилизации ВЭТС\\ВЭССХТ',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: true,
                    custom_text: '',
                    text: 'С6 - Пустое поле для нового риска',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
            ],

            questions2: [
                {
                    edit: false,
                    text: 'Э1 - Риски деятельности по управлению бесхозяйными  отходами',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'Э2 - Риски деятельности по организации управления отходами продукции (товаров), на которые распространяется РОП* ',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'Э3 - Риски деятельности инвентаризации парниковых газов и системы торговли выбросами',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: true,
                    custom_text: '',
                    text: 'Э4 -Пустое поле для нового риска',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
            ],

            questions3: [
                {
                    edit: false,
                    text: 'Ф1 - Кредитный риск',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'Ф2 - Риск потери ликвидности',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'Ф3 -  Налоговые риски',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'Ф4 - Рыночный риск',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: true,
                    custom_text: '',
                    text: 'Ф5 - Пустое поле для нового риска',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
            ],

            questions4: [
                {
                    edit: false,
                    text: 'О1 -  Риски существенных искажений в финансовой отчетности',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О2 - ИТ риски',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О3 - Риски информационной безопасности',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О4 - Риски процесса контроля за полнотой уплаты УП',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О5 - Риски процесса сбора УП',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О6- Риски процесса закупок',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О7 - HR риски',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О8 - Охрана труда',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'О9 - Риски, связанные с процессом разработки и согласования внутренних нормативных документов Общества',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: true,
                    custom_text: '',
                    text: 'О10 - Пустое поле для нового риска',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
            ],

            questions5: [
                {
                    edit: false,
                    text: 'П1 - Судебные разбирательства',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'П2 - Коррупционные риски',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: false,
                    text: 'П3 - Несоотвествие Общества требованиям, установленным к субъектам специального права',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
                {
                    edit: true,
                    custom_text: '',
                    text: 'П4 -Пустое поле для нового риска',
                    type: 'rating',
                    options: [1, 2, 3, 4, 5]
                },
            ],

            answers1: [
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
            ],
            answers2: [
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
            ],
            answers3: [
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
            ],
            answers4: [
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
            ],
            answers5: [
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
                {probability: null, impact: null, comment: ''},
            ],
            comment: '',
            isCompleted: false,
            allResults: []
        };
    },
    methods: {
        async saveAnswers() {
            if (!this.isCompleted) {
                if (this.answers1[0].impact && this.answers2[0].impact && this.answers3[0].impact && this.answers4[0].impact && this.answers5[0].impact) {
                    storePollingChoice({
                        data: JSON.stringify({
                            questions1: this.questions1,
                            questions2: this.questions2,
                            questions3: this.questions3,
                            questions4: this.questions4,
                            questions5: this.questions5,
                            answers1: this.answers1,
                            answers2: this.answers2,
                            answers3: this.answers3,
                            answers4: this.answers4,
                            answers5: this.answers5,
                            comment: this.comment,
                        }),
                        polling_id: parseInt(this.id)
                    }).then(() => {
                        this.isCompleted = true
                        this.$emitter.emit('PollingChoiceStore')
                    })
                }
            }
        },

        getData() {
            getPollingData(this.id).then((res) => {
                if (res.choices) {
                    this.isCompleted = true
                    let result = JSON.parse(res.choices.data)
                    this.answers1 = result.answers1
                    this.answers2 = result.answers2
                    this.answers3 = result.answers3
                    this.answers4 = result.answers4
                    this.answers5 = result.answers5
                    this.questions1 = result.questions1
                    this.questions2 = result.questions2
                    this.questions3 = result.questions3
                    this.questions4 = result.questions4
                    this.questions5 = result.questions5
                    if (result.comment) {
                        this.comment = result.comment
                    }
                }

                    if ((this.user.employee.department_id === 31 || this.user.employee.id === 1)) {
                        if (res.result.length > 0) {
                            let result = res.result

                            result.forEach(el => {
                                let data = JSON.parse(el.data)
                                this.allResults.push({
                                    employee: el.employee,
                                    res: data
                                });
                            })
                        }
                    }
            })
        },

        printSurvey() {
            // Сохраните текущее содержимое страницы
            const originalContent = document.body.innerHTML;

            // Получите содержимое элемента с id="print"
            const printContent = document.getElementById('print').innerHTML;

            // Замените содержимое body на содержимое для печати
            document.body.innerHTML = printContent;

            // Откройте диалог печати
            window.print();

            // Верните исходное содержимое страницы
            document.body.innerHTML = originalContent;

            // Обновите Vue, чтобы восстановить привязки событий
            this.$nextTick(() => {
                this.$forceUpdate();
            });
        },
    },

    created() {
        this.getData()
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
    },
};
</script>
