<template>

    <q-dialog v-model="knowledgeAddDialog" persistent>
        <knowledge-form/>
    </q-dialog>

    <q-dialog v-model="knowledgeDetailDialog" persistent>
        <knowledge-detail :id="knowledge_id"/>
    </q-dialog>

    <q-dialog v-model="knowledgeDocumentDialog" style="width: 100%">
        <knowledge-document :id="knowledge_id"/>
    </q-dialog>
</template>

<script>

import KnowledgeForm from "@/views/knowledge/KnowledgeForm.vue";
import KnowledgeDetail from "@/views/knowledge/KnowledgeDetail.vue";
import KnowledgeDocument from "@/views/knowledge/KnowledgeDocument.vue";
export default {

    components: {
        KnowledgeDetail,
        KnowledgeForm,
        KnowledgeDocument,
    },

    data(){
        return{
            knowledgeAddDialog: false,
            knowledgeDetailDialog: false,
            knowledgeDocumentDialog: false,

            knowledge_id: null
        }
    },


    mounted(){
        this.$emitter.on('knowledge_delete', (value) => {
            this.knowledgeDetailDialog = false
        });

        this.$emitter.on('knowledge_form_dialog', (value) => {
            this.knowledgeAddDialog = false
        });

        this.$emitter.on('knowledge_dialog', (value) => {
            this.knowledge_id = value.id
            if(value.dialog === 'document'){
                this.knowledgeDocumentDialog = true
            }
            if(value.dialog === 'add'){
                this.knowledgeAddDialog = true
            }
            if(value.dialog === 'detail'){
                this.knowledgeDetailDialog = true
            }
        })
    }

}
</script>

<style scoped>

</style>
