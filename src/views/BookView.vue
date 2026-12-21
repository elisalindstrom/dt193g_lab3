<script setup>
import { ref, onMounted } from 'vue';
import BookList from '@/components/BookList.vue';

const API_URL = 'https://dt193g-lab2-2-l3es.onrender.com/books'
const books = ref([])
const error = ref('')

// Hämta böcker från webbtjänst
async function fetchBooks() {
    try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error('Det gick inte att hämta böcker')
        books.value = await response.json()
    } catch (err) {
        error.value = err.message
    }
}

// Ta bort en bok
async function deleteBook(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error('Det gick inte radera boken')
        books.value = books.value.filter((b) => b._id !== id)
    } catch (err) {
        error.value = err.message
    }
}

onMounted(fetchBooks)
</script>

<template>
    <h1>Böcker</h1>
    <p v-if="error">{{ error }}</p>
    <BookList :books="books" @delete-book="deleteBook" />
</template>