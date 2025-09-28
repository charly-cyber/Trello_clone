<template>
  <div class="min-h-screen pt-32 px-4">
    <!-- Container centré -->
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200 p-4 rounded-t-xl">
        <div class="flex items-center justify-between">
          <router-link
            to="/"
            class="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              ></path>
            </svg>
            Retour au tableau
          </router-link>

          <div class="flex gap-2">
            <button
              @click="editMode = !editMode"
              :class="[
                'px-4 py-2 text-sm rounded-lg transition-colors',
                editMode
                  ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  : 'bg-blue-600 text-white hover:bg-blue-700',
              ]"
            >
              {{ editMode ? 'Annuler' : 'Modifier' }}
            </button>

            <button
              @click="deletePost"
              class="px-4 py-2 text-sm text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="bg-white flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <!-- Content -->
      <div v-else-if="post" class="bg-white shadow-lg rounded-b-xl overflow-hidden flex gap-6">
        <!-- Partie détails du post -->
        <div class="flex-1 p-8 border-r border-gray-100">
          <!-- Post Header -->
          <div v-if="!editMode">
            <h1 class="text-4xl font-bold text-gray-900 mb-6">
              {{ post.title.rendered }}
            </h1>

            <!-- Métadonnées du post -->
            <div class="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-6">
              <div class="flex items-center bg-green-50 px-3 py-2 rounded-lg">
                <svg
                  class="w-4 h-4 mr-2 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  ></path>
                </svg>
                <span class="font-medium">Créé le {{ formatDate(post.date) }}</span>
              </div>

              <div
                v-if="post.modified !== post.date"
                class="flex items-center bg-blue-50 px-3 py-2 rounded-lg"
              >
                <svg
                  class="w-4 h-4 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  ></path>
                </svg>
                <span class="font-medium">Modifié le {{ formatDate(post.modified) }}</span>
              </div>

              <div class="flex items-center bg-gray-100 px-3 py-2 rounded-lg">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                <span class="font-medium">Publié</span>
              </div>
            </div>

            <!-- Catégories -->
            <div v-if="post.categories && post.categories.length">
              <h3 class="text-sm font-medium text-gray-700 mb-2">Catégories</h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="categoryId in post.categories"
                  :key="categoryId"
                  class="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {{ getCategoryName(categoryId) }}
                </span>
              </div>
            </div>

            <!-- Contenu du post -->
            <div class="prose prose-lg max-w-none mt-6">
              <div class="text-gray-700 leading-relaxed" v-html="post.content.rendered"></div>
            </div>
          </div>

          <!-- Mode édition -->
          <div v-else>
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Titre</label>
              <input
                v-model="editTitle"
                type="text"
                class="w-full px-4 py-3 text-2xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Titre de l'article"
              />
            </div>

            <div v-if="categoryStore.categories.length">
              <label class="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
              <select
                v-model="editCategoryId"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Aucune catégorie</option>
                <option
                  v-for="category in categoryStore.categories"
                  :key="category.id"
                  :value="category.id"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>

            <div class="mt-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Contenu</label>
              <textarea
                v-model="editContent"
                rows="15"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-y"
                placeholder="Contenu de l'article"
              ></textarea>
            </div>

            <div class="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                @click="cancelEdit"
                class="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                @click="updatePost"
                :disabled="!editTitle.trim() || !editContent.trim()"
                class="px-6 py-3 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>

        <!-- PARTIE COMMENTAIRES  -->
        <div class="border-s border-gray-100 p-5">
          <h4 class="font-bold flex items-center gap-2 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 8h10M7 12h4m1 8a9 9 0 100-18 9 9 0 000 18z"
              />
            </svg>
            Commentaires et activité
          </h4>

          <!-- Ajout  de commentaire -->
          <div class="mt-6">
            <button
              @click="displayAddform = !displayAddform"
              class="mb-6 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              Ajouter un commentaire
            </button>
            <!-- Formulaire  -->
            <form v-if="displayAddform" action="" @submit.prevent="addComment">
              <div class="w-full px-3 mt-5">
                <label
                  class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                  for="grid-password"
                >
                  Commentaire
                </label>
                <input
                  v-model="content"
                  class="w-full px-3 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  id="grid-password"
                  type="text"
                  placeholder="Votre commentaire..."
                />
              </div>
              <button type="submit" class="mx-5">Envoyer</button>
            </form>
          </div>

          <!-- Liste commentaires -->

          <div
            v-for="comment in commentStore.comments"
            :key="comment.id"
            class="flex gap-3 mb-6 mt-4"
          >
            <ManageComment :comment="comment" />
          </div>
        </div>
        <!-- FIN PARTIE COMMENTAIRE -->
      </div>

      <!-- Message si post non trouvé -->
      <div v-else class="bg-white rounded-xl shadow-lg p-12 text-center">
        <div class="text-gray-400 mb-4">
          <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            ></path>
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">Article non trouvé</h2>
        <p class="text-gray-600">Cet article n'existe pas ou a été supprimé.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostStore } from '@/stores/PostStore'
import { useCategoriesStore } from '@/stores/categories'
import { useCommentStore } from '@/stores/comments'
import ManageComment from '@/components/CommentComponent/ManageComment.vue'

const displayAddform = ref(false)
const commentStore = useCommentStore()
const content = ref("")

const route = useRoute()
const router = useRouter()
const store = usePostStore()
const categoryStore = useCategoriesStore()

const post = ref(null)
const loading = ref(true)
const editMode = ref(false)
const editTitle = ref('')
const editContent = ref('')
const editCategoryId = ref('')

onMounted(async () => {
  try {
    await store.fetchPost(route.params.id)
    post.value = store.selectedPost

    // Chargeons uniquement les commantaires lié au post
    if (post.value) {
      await commentStore.getCommentsByPost(post.value.id)

      editTitle.value = post.value.title.rendered
      editContent.value = post.value.content.rendered.replace(/<[^>]+>/g, '')

      if (post.value.categories && post.value.categories.length > 0) {
        editCategoryId.value = post.value.categories[0]
      }
    }

    await categoryStore.fetchAll()
  } catch (error) {
    console.error('Erreur lors du chargement:', error)
  } finally {
    loading.value = false
  }
})

//Applelons la fonction pour jouter un commentaire
async function addComment() {
  if (!content.value.trim()) {
    alert("Le commentaire ne peut pas être vide")
    return
  }

  try {
    await commentStore.addComment({
      post: post.value.id,
      content: content.value,
    })

    //On recharge uniquement les commentaire liés à ce post
    await commentStore.getCommentsByPost(post.value.id)

    // On restore le formulaire
    content.value = ""
    displayAddform.value = false
  } catch (error) {
    console.error("Erreur lors de l’ajout du commentaire:", error)
    alert("Impossible d’ajouter le commentaire")
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getCategoryName = (categoryId) => {
  const category = categoryStore.categories.find((c) => c.id === categoryId)
  return category ? category.name : `Catégorie ${categoryId}`
}

const updatePost = async () => {
  if (!editTitle.value.trim() || !editContent.value.trim()) return

  try {
    const updateData = {
      title: editTitle.value.trim(),
      content: editContent.value.trim(),
    }

    // on ajoute mainetenant la catégorie si elle est sélectionnée
    if (editCategoryId.value) {
      updateData.categories = [parseInt(editCategoryId.value)]
    }

    await store.updatePost(post.value.id, updateData)

    // on fait le rechargement du post mis à jour
    await store.fetchPost(route.params.id)
    post.value = store.selectedPost
    editMode.value = false
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error)
    alert('Erreur lors de la mise à jour du post')
  }
}

  const cancelEdit = () => {
  editMode.value = false
  editTitle.value = post.value.title.rendered
  editContent.value = post.value.content.rendered.replace(/<[^>]+>/g, '')

  if (post.value.categories && post.value.categories.length > 0) {
    editCategoryId.value = post.value.categories[0]
  } else {
    editCategoryId.value = ''
  }
}

const deletePost = async () => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce post ? Cette action est irréversible.')) {
    try {
      await store.deletePost(post.value.id)
      router.push('/')
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      alert('Erreur lors de la suppression du post')
    }
  }
}
</script>
