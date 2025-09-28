import { defineStore } from 'pinia'

const url = import.meta.env.VITE_API_URL
const TOKEN = import.meta.env.VITE_API_TOKEN;

export const useCategoriesStore = defineStore('categories', {
  state: () => ({
    categories: [],
    selected: null,
    loading: false,
    error: null,
  }),

  actions: {
    // Lire toutes les catégories
    async fetchAll() {
      this.loading = true
      try {
        const res = await fetch(`${url}/categories`)
        this.categories = await res.json()
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    },

    // Créer une catégorie
    async createCategory(payload) {
      try {
        await fetch(`${url}/categories`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${TOKEN}`
          },
          body: JSON.stringify(payload)
        })
        this.fetchAll()
      } catch (e) {
        this.error = e.message
      }
    },

    // Récupérer une catégorie par id
    async fetchById(id) {
      try {
        const res = await fetch(`${url}/categories/${id}`)
        this.selected = await res.json()
      } catch (e) {
        this.error = e.message
      }
    },

    // Modifier une catégorie
    async updateCategory(id, payload) {
      try {
        await fetch(`${url}/categories/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${TOKEN}`
          },
          body: JSON.stringify(payload)
        })
        this.fetchAll()
      } catch (e) {
        this.error = e.message
      }
    },

    // Supprimer une catégorie
    async deleteCategory(id) {
      try {
         await fetch(`${url}/categories/${id}?force=true`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${TOKEN}`
          }
        })
        this.fetchAll()
      } catch (e) {
        this.error = e.message
      }
    }
  }
})
