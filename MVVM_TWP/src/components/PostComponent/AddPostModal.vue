<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 class="text-xl font-bold text-gray-900">Créer un Post</h2>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 transition-colors">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
      </div>

      <!-- Body -->
      <div class="p-6">
        <form @submit.prevent="submit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Titre</label>
            <input
              v-model="title"
              type="text"
              placeholder="Entrez le titre du post..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Contenu</label>
            <textarea
              v-model="content"
              placeholder="Rédigez le contenu du post..."
              rows="4"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
              required
            ></textarea>
          </div>

          <!-- Actions -->
          <div class="flex justify-end gap-3 pt-4">
            <button
              type="button"
              @click="$emit('close')"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="!title.trim() || !content.trim() || !selectedCategoryId"
              class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Publier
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

  const props = defineProps({
    selectedCategory: {
      type: Object,
      default: null,
    },
  })

  const title = ref('')
  const content = ref('')
  const selectedCategoryId = ref('')
  const store = usePostStore()

  const emit = defineEmits(['close', 'created'])

  onMounted(() => {

    if (props.selectedCategory) {
      selectedCategoryId.value = props.selectedCategory.id
    }
  })

  const submit = async () => {
    if (!title.value.trim() || !content.value.trim() || !selectedCategoryId.value) return

    try {
      const newPost = await store.createPost({
        title: title.value.trim(),
        content: content.value.trim(),
        status: 'publish',
        categories: [parseInt(selectedCategoryId.value)],
      })

      emit('created', newPost)
      emit('close')

      // Reset form
      title.value = ''
      content.value = ''
      selectedCategoryId.value = ''
    } catch (error) {
      console.error('Erreur lors de la création du post:', error)
    }
  }
</script>
