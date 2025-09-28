<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md">
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 class="text-xl font-bold text-gray-900">
          {{ editingCategory ? 'Modifier la catégorie' : 'Créer une catégorie' }}
        </h2>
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
            <label class="block text-sm font-medium text-gray-700 mb-2">Nom de la catégorie</label>
            <input v-model="name" type="text" placeholder="Entrez le nom de la catégorie..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required />
          </div>

          <!-- Actions -->
          <div class="flex justify-end gap-3 pt-4">
            <button type="button" @click="$emit('close')"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              Annuler
            </button>
            <button type="submit" :disabled="!name.trim()"
              class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              {{ editingCategory ? 'Modifier' : 'Créer' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted, watch } from 'vue'
  import { useCategoriesStore } from '@/stores/categories'

  const props = defineProps({
    editingCategory: {
      type: Object,
      default: null,
    },
  })

  const name = ref('')
  const store = useCategoriesStore()

  const emit = defineEmits(['close', 'created', 'updated'])

  onMounted(() => {
    if (props.editingCategory) {
      name.value = props.editingCategory.name
    }
  })

  watch(
    () => props.editingCategory,
    (newVal) => {
      if (newVal) {
        name.value = newVal.name
      } else {
        name.value = ''
      }
    },
  )

  const submit = async () => {
    if (!name.value.trim()) return

    try {
      if (props.editingCategory) {
        await store.updateCategory(props.editingCategory.id, { name: name.value.trim() })
        emit('updated')
      } else {
        await store.createCategory({ name: name.value.trim() })
        emit('created')
      }

      emit('close')
      name.value = ''
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de la catégorie:', error)
    }
  }
</script>
