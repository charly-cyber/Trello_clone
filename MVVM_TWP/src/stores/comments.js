import api from '@/api/api'
import { defineStore } from 'pinia'
export const useCommentStore = defineStore('comments', {
  state: () => ({
    comments: JSON.parse(localStorage.getItem('comments')) || [],
  }),
  actions: {
    async getAllComments() {
      // recuperation des comments
      try {
        const response = await api.get('/comments')
        this.comments = response.data
      } catch (error) {
        console.error('Erreur de recuperation', error)
      }
    },

    async getCommentsByPost(postId) {
      try {
        const res = await api.get(`/comments?post=${postId}`)
        this.comments =  res.data
      } catch (error) {
        console.error("Erreur lors du chargement des commentaires:", error)
      }
    },


    // add comment
    async addComment(data) {
      try {
        // envoi à l'API
        const response = await api.post('/comments/', data)
        this.comments.push(response.data)
      } catch (error) {
        console.error('Erreur de creation', error)
      }
    },

    // update comment
    async updateComment(dataUpdate, commentId) {
      try {
        const response = await api.put(`/comments/${commentId}`, dataUpdate)

        const index = this.comments.findIndex((c) => c.id === response.data.id)
        if (index !== -1) {
          this.comments[index] = response.data
        }
      } catch (error) {
        console.error('Erreur de update', error)
      }
    },

    // delete  acommen t
    async deleteComment(commentId) {
      try {
        await api.delete(`/comments/${commentId}`)
        this.comments = this.comments.filter((c) => c.id !== commentId)
      } catch (error) {
        console.error('Erreur API', error)
      }
    },
    // delete all comments

    deleteAllComments() {
      this.comments.length = 0
      api.delete(`${URL}/comments/`)
    },
    // token :

    // sauvegarde dans le localStorage
    saveComments() {
      localStorage.setItem('posts', JSON.stringify(this.posts))
    },
  },
  persist: {
    key: 'comments',
    paths: ['comments'],
  },
  // getters: {
  //     doubleCount: (state) => state.count * 2,
  // },
})

// import { defineStore } from 'pinia'

// const URL = 'http://localhost:10004/wp-json/wp/v2'
// const TOKEN =
//   'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjEwMDA0IiwiaWF0IjoxNzU4NjQ1MTk2LCJuYmYiOjE3NTg2NDUxOTYsImV4cCI6MTc1OTI0OTk5NiwiZGF0YSI6eyJ1c2VyIjp7ImlkIjoiMSJ9fX0.eDfmHg3DNIbFDlFjkwcKJ6J8KuByWfH7x9p2zL90u8c'

// export const useCommentStore = defineStore('comments', {
//   state: () => ({
//     commentsByPost: {}, // { postId: [comment1, comment2] }
//     posts: [],
//     loading: false,
//     error: null,
//   }),

//   actions: {
//     // recuperer les posts

//     async fetchPost() {
//       // this.loading = true
//       try {
//         const res = await fetch(`${URL}/posts`)
//         // if (!res.ok) throw new Error(`Erreur ${res.status}`)
//         //  this.posts = await res.json();
//          this.posts =  res.data;
//          console.log( this.posts);
//               // alert(this.posts.data);
//       } catch (e) {
//         this.error = e.message
//         console.error('Erreur de fetch:', e)
//       }
//     },

//     // recuperer les commentaires d’un post
//     async fetchByPost(postId) {
//       this.loading = true
//       try {
//         const res = await fetch(`${URL}/comments?post=${postId}`)
//         if (!res.ok) throw new Error(`Erreur ${res.status}`)
//         const data = await res.json()
//         this.commentsByPost[postId] = data
//       } catch (e) {
//         this.error = e.message
//         console.error('Erreur de fetch:', e)
//       } finally {
//         this.loading = false
//       }
//     },

//     // creer un commentaire
//     async addComment(postId, payload) {
//       try {
//         const res = await fetch(`${URL}/comments`, {
//           method: 'POST',
//           headers: {
//             Authorization: `Bearer ${TOKEN}`,
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             post: postId,
//             ...payload,
//           }),
//         })
//         if (!res.ok) throw new Error(`Erreur ${res.status}`)
//         const newComment = await res.json()

//         if (!this.commentsByPost[postId]) this.commentsByPost[postId] = []
//         this.commentsByPost[postId].push(newComment)
//       } catch (e) {
//         console.error('Erreur lors de la creation:', e)
//       }
//     },

//     // Supprimer un commentaire
//     async deleteComment(postId, id) {
//       try {
//         const res = await fetch(`${URL}/comments/${id}?force=true`, {
//           method: 'DELETE',
//           headers: {
//             Authorization: `Bearer ${TOKEN}`,
//           },
//         })
//         if (!res.ok) throw new Error(`Erreur ${res.status}`)
//         this.commentsByPost[postId] = this.commentsByPost[postId].filter((c) => c.id !== id)
//       } catch (e) {
//         console.error('deleteComment error:', e)
//       }
//     },
//   },
// })
// async fetchComments(post = null) {
//   try {
//     // si post est fourni, on filtre par post
//     const url = post ? `${URL}/comments/?post=${post}` : '${URL}/comments/'
//     const res = await api.get(url)

//     this.comments = res.data.map((com) => ({
//       id: com._id || com.id,
//       post: com.post,
//       text: com.text,
//       date: com.date || new Date().toISOString(),
//     }))

//     localStorage.setItem('comments', JSON.stringify(this.comments))
//   } catch (err) {
//     console.error('Erreur API comments', err)

//     //  si l'API echoue
//     const localData = localStorage.getItem('comments')
//     if (localData) this.comments = JSON.parse(localData)
//   }
// },
