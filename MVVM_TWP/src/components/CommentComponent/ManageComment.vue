<template>
  <div class="form flex gap-3">
    <!-- Avatar -->
    <div class="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
      {{ comment.author }}
    </div>

    <!-- Contenu -->
    <div class="flex-1 my-3">
      <div class="flex items-center gap-2">
        <span class="font-semibold text-gray-800">{{ comment.author }}</span>
        <span class="text-sm text-gray-500">{{ comment.date }}</span>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="saveEditComment">
        <div class="w-full px-3 mt-5">
          <input
            v-model="content"
            :disabled="!isEdit"
            class="appearance-none block w-full bg-gray-100 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 focus:outline-none focus:bg-white focus:border-gray-300"
            type="text"
          />
        </div>

        <!-- Boutons Enregistrer/Annuler -->
        <div class="flex gap-2" v-if="isEdit">
          <button type="button" class="btn btn-secondary flex-1" @click="cancelEdit">Annuler</button>
          <button type="submit" class="btn btn-primary flex-1">Enregistrer</button>
        </div>
      </form>

      <!-- Boutons Modifier/Supprimer -->
      <div class="flex gap-4 text-sm text-blue-600 mt-2" v-if="!isEdit">
        <button @click="startEdit" class="text-blue-500">Modifier</button>
        <button @click="deleteComment" class="text-red-600">Supprimer</button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { stripHtml } from '@/api/format'
  import { ref, watch } from 'vue'
  import { useCommentStore } from '@/stores/comments'

  const props = defineProps({
    comment: { type: Object, required: true }
  })

  const commentStore = useCommentStore()
  const content = ref(stripHtml(props.comment.content.rendered))
  const isEdit = ref(false)

  // Surveiller si le contenu du commentaire change (synchro avec props)
  watch(
    () => props.comment.content.rendered,
    (val) => {
      content.value = decodeHtml(stripHtml(val))
    },
    { immediate: true }
  )

  function decodeHtml(html) {
    const txt = document.createElement("textarea")
    txt.innerHTML = html
    return txt.value
  }

  function startEdit() {
    isEdit.value = true
  }

  function cancelEdit() {
    isEdit.value = false
    content.value = stripHtml(props.comment.content.rendered)
  }

  function saveEditComment() {
    if (!content.value.trim()) {
      alert("Le contenu ne peut pas être vide")
      return
    }
    commentStore.updateComment(
      { content: content.value },
      props.comment.id
    )
    isEdit.value = false
  }

  function deleteComment() {
    commentStore.deleteComment(props.comment.id)
  }
</script>
