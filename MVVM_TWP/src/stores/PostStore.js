import { defineStore } from 'pinia';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;
const TOKEN = import.meta.env.VITE_API_TOKEN;

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [],
    selectedPost: null
  }),

  actions: {
    async fetchPosts() {
      try {
        const res = await axios.get(`${API_URL}/posts`);
        this.posts = res.data;
      } catch (err) {
        console.error('Erreur fetchPosts:', err);
      }
    },

    async fetchPost(id) {
      try {
        const res = await axios.get(`${API_URL}/posts/${id}`);
        this.selectedPost = res.data;
      } catch (err) {
        console.error('Erreur fetchPost:', err);
      }
    },

    async createPost(data) {
      try {
        const res = await axios.post(`${API_URL}/posts`, data, {
          headers: { Authorization: `Bearer ${TOKEN}` }
        });
        this.posts.push(res.data);
      } catch (err) {
        console.error('Erreur createPost:', err);
      }
    },

    async updatePost(id, data) {
      try {
        const res = await axios.put(`${API_URL}/posts/${id}`, data, {
          headers: { Authorization: `Bearer ${TOKEN}` }
        });
        this.posts = this.posts.map(p => p.id === id ? res.data : p);
      } catch (err) {
        console.error('Erreur updatePost:', err);
      }
    },

    async deletePost(id) {
      try {
        await axios.delete(`${API_URL}/posts/${id}`, {
          headers: { Authorization: `Bearer ${TOKEN}` }
        });
        this.posts = this.posts.filter(p => p.id !== id);
      } catch (err) {
        console.error('Erreur deletePost:', err);
      }
    }
  },
persist: true
  
});
