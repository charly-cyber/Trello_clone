<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 class="text-xl font-bold text-gray-900">Modifier le post</h2>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 transition-colors">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <!-- Body -->
      <div class="p-6">
        <form @submit.prevent="submit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Titre</label>
            <input v-model="title" type="text" placeholder="Entrez le titre du post..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Contenu</label>
            <textarea v-model="content" placeholder="Rédigez le contenu du post..." rows="6"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
              required></textarea>
          </div>

          <!-- Modification de catégorie -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
            <select v-model="selectedCategoryId"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required>
              <option value="">Sélectionner une catégorie</option>
              <option v-for="category in categoryStore.categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>

          <!-- Actions -->
          <div class="flex justify-end gap-3 pt-4">
            <button type="button" @click="$emit('close')"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              Annuler
            </button>
            <button type="submit" :disabled="!title.trim() || !content.trim() || !selectedCategoryId"
              class="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              Mettre à jour
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePostStore } from '@/stores/PostStore'
import { useCategoriesStore } from '@/stores/categories'

const props = defineProps({
  post: {
    type: Object,
    required: true
  }
})

const title = ref('')
const content = ref('')
const selectedCategoryId = ref('')
const store = usePostStore()
const categoryStore = useCategoriesStore()

const emit = defineEmits(['close', 'updated'])

onMounted(() => {
  title.value = props.post.title?.rendered || ''
  content.value = props.post.content?.rendered?.replace(/<[^>]+>/g, '') || ''

  // Récupérer la première catégorie si elle existe
  if (props.post.categories && props.post.categories.length > 0) {
    selectedCategoryId.value = props.post.categories[0].toString()
  }
})

const submit = async () => {
  if (!title.value.trim() || !content.value.trim() || !selectedCategoryId.value) return

  try {
    const updatedPost = await store.updatePost(props.post.id, {
      title: title.value.trim(),
      content: content.value.trim(),
      categories: [parseInt(selectedCategoryId.value)]
    })

    emit('updated', updatedPost)
    emit('close')
  } catch (error) {
    console.error('Erreur lors de la mise à jour du post:', error)
    alert('Erreur lors de la mise à jour de l\'article')
  }
}
</script>
