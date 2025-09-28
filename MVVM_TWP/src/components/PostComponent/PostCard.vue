<template>
  <h1>hello</h1>
  <div
    class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-all duration-200 group"
    @click="$emit('click')">
    <!-- Le header avec le titre -->
    <div class="flex items-start justify-between mb-3">
      <h3
        class="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 flex-1 group-hover:text-blue-600 transition-colors">
        {{ post.title.rendered }}
      </h3>

      <!-- Les actions  -->
      <div class="flex items-center space-x-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button @click.stop="$emit('edit')"
          class="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors" title="Modifier">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z">
            </path>
          </svg>
        </button>
        <button @click.stop="$emit('delete')"
          class="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors" title="Supprimer">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
            </path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Contenu -->
    <p class="text-gray-600 text-xs leading-relaxed line-clamp-3 mb-4">
      {{ cleanContent }}
    </p>

    <!-- Footer avec métadonnées -->
    <div class="flex items-center justify-between text-xs text-gray-500">
      <div class="flex items-center space-x-2">
        <span class="w-2 h-2 bg-green-400 rounded-full"></span>
        <span>{{ formatDate(post.date) }}</span>
      </div>

      <!-- Badge de catégorie  -->
      <div v-if="post.categories && post.categories.length" class="flex space-x-1">
        <span v-for="categoryId in post.categories.slice(0, 2)" :key="categoryId"
          class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
          {{ getCategoryName(categoryId) }}
        </span>
        <span v-if="post.categories.length > 2" class="text-gray-400">
          +{{ post.categories.length - 2 }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    post: {
      type: Object,
      required: true
    }
  });

  defineEmits(['click', 'edit', 'delete']);

  // Nettoyer le HTML et limiter le contenu
  const cleanContent = computed(() => {
    if (!props.post.content?.rendered) return 'Pas de contenu';
    return props.post.content.rendered
      .replace(/<[^>]+>/g, '')
      .slice(0, 120) + (props.post.content.rendered.length > 120 ? '...' : '');
  });

  // Formater la date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short'
    });
  };

  </script>

  <style scoped>
  .line-clamp-2 {
    overflow: hidden;
    display: block;
    line-height: 1.5em;
    max-height: 3em;
  }

  .line-clamp-3 {
    overflow: hidden;
    display: block;
    line-height: 1.5em;
    max-height: 4.5em;
  }
</style>
