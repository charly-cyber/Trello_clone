<template>
  <div class="home">
    <!-- Conteneur avec défilement horizontal -->
    <div class="flex overflow-x-auto w-full thin-scrollbar space-x-4 p-2 pb-4 items-start">
      <!-- Boucle pour afficher les catégories -->
      <TrelloColumn
        v-for="category in store.categories"
        :key="category.id"
        :category="category"
        @edit="editCategory"
        @delete="deleteCategory"
        @add-post="openAddPostModal"
        @post-click="goToPostDetail"
        @edit-post="editPost"
        @delete-post="deletePost"
        class="flex-shrink-0"
      />

      <!-- Bouton d'ajout de catégorie -->
      <button
        @click="showCategoryModal = true"
        class="flex rounded bg-opacity-30 bg-blue-800 h-10 py-2 px-5 w-64 element font-bold justify-center items-center transition-colors flex-shrink-0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="text-white"
        >
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <h3 class="ms-2 text-white">Ajouter une catégorie</h3>
      </button>
    </div>

    <!-- Modals -->
    <CategoryModal
      v-if="showCategoryModal"
      :editing-category="editingCategory"
      @close="closeCategoryModal"
      @created="onCategoryCreated"
      @updated="onCategoryUpdated"
    />

    <AddPostModal
      v-if="showAddPostModal"
      :selected-category="selectedCategory"
      @close="closeAddPostModal"
      @created="onPostCreated"
    />

    <EditPostModal
      v-if="showEditPostModal && editingPost"
      :post="editingPost"
      @close="closeEditPostModal"
      @updated="onPostUpdated"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCategoriesStore } from '@/stores/categories'
import { usePostStore } from '@/stores/PostStore'
import TrelloColumn from '@/components/TrelloColumn.vue'
import CategoryModal from '@/components/CategoryComponent/CategoryModal.vue'
import AddPostModal from '@/components/PostComponent/AddPostModal.vue'
import EditPostModal from '@/components/PostComponent/EditPostModal.vue'

const store = useCategoriesStore()
const postStore = usePostStore()
const router = useRouter()

// États des modals
const showCategoryModal = ref(false)
const showAddPostModal = ref(false)
const showEditPostModal = ref(false)

// États d'édition
const editingCategory = ref(null)
const editingPost = ref(null)
const selectedCategory = ref(null)

onMounted(async () => {
  await store.fetchAll()
  await postStore.fetchPosts()
})

// Gestion des catégories
const editCategory = (category) => {
  editingCategory.value = category
  showCategoryModal.value = true
}

const deleteCategory = async (category) => {
  if (
    confirm(
      `Êtes-vous sûr de vouloir supprimer la catégorie "${category.name}" ? Tous les posts de cette catégorie seront également supprimés.`,
    )
  ) {
    try {
      // Supprimer d'abord tous les posts de cette catégorie
      const postsToDelete = postStore.posts.filter(
        (post) => post.categories && post.categories.includes(category.id),
      )

      for (const post of postsToDelete) {
        await postStore.deletePost(post.id)
      }

      // Puis supprimer la catégorie
      await store.deleteCategory(category.id)
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      alert('Erreur lors de la suppression de la catégorie')
    }
  }
}

const closeCategoryModal = () => {
  showCategoryModal.value = false
  editingCategory.value = null
}

// Gestion des posts
const openAddPostModal = (category) => {
  selectedCategory.value = category
  showAddPostModal.value = true
}

const closeAddPostModal = () => {
  showAddPostModal.value = false
  selectedCategory.value = null
}

const onPostCreated = () => {
  // Le post est déjà ajouté via le store
}

const goToPostDetail = (post) => {
  router.push(`/posts/${post.id}`)
}

const editPost = (post) => {
  editingPost.value = post
  showEditPostModal.value = true
}

const closeEditPostModal = () => {
  showEditPostModal.value = false
  editingPost.value = null
}

const onPostUpdated = () => {
  // Le post est déjà mis à jour via le store
}

const deletePost = async (post) => {
  if (confirm(`Êtes-vous sûr de vouloir supprimer le post "${post.title.rendered}" ?`)) {
    try {
      await postStore.deletePost(post.id)
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      alert('Erreur lors de la suppression du post')
    }
  }
}
</script>

<style>
.home {
  margin-top: 150px;
  margin-left: 20px;
  margin-right: 20px;
}

.thin-scrollbar::-webkit-scrollbar {
  height: 4px; 
}

.thin-scrollbar::-webkit-scrollbar-thumb {
  background: #9ca3af;
  border-radius: 4px;
}

.thin-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
</style>
