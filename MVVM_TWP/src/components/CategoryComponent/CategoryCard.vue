<template>
  <div class="bg-white rounded-lg shadow w-64 flex-shrink-0 flex flex-col max-h-96">
    <!-- En-tête -->
    <div class="flex items-center justify-between px-4 py-2 border-b">
      <h3 class="font-semibold text-gray-800">{{ category.name }}</h3>
      <div class="flex space-x-2">
        <button @click="$emit('edit', category)" title="Modifier">
          <svg class="w-4 h-4 text-gray-500 hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button @click="$emit('delete', category.id)" title="Supprimer">
          <svg class="w-4 h-4 text-gray-500 hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
    <!-- Liste des posts -->
    <div class="flex-1 overflow-y-auto space-y-2 p-2 min-h-0">
      <PostCard v-for="post in posts" :key="post.id" :post="post" @click="$emit('view', post.id)" />
    </div>
    <!-- Ajouter un post -->
    <button @click="$emit('add-post', category.id)"
      class="mt-auto px-4 py-2 bg-blue-600 text-white text-sm rounded-b-lg hover:bg-blue-700 flex-shrink-0">
      + Ajouter un post
    </button>
  </div>
</template>
<script setup>
import PostCard from '@/components/PostComponent/PostCard.vue'
const { category, posts } = defineProps({
  category: { type: Object, required: true },
  posts: { type: Array, default: () => [] }
})
</script>
