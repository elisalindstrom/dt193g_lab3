<script setup>
import { ref, onMounted } from 'vue';
import BookList from '@/components/BookList.vue';
import BookForm from '@/components/BookForm.vue';

const API_URL = 'https://dt193g-lab2-2-l3es.onrender.com/books'
const books = ref([])
const error = ref('')
const message = ref('')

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

// Lägg till en bok
async function addBook(newBook) {
    error.value = ''
    message.value = ''

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newBook)
        })
        
        if (!response.ok) throw new Error('Det gick inte att lägga till boken')
        const created = await response.json()
        books.value.push(created)
        message.value = `Bok tillagd!`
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
        message.value = `Bok borttagen!`
    } catch (err) {
        error.value = err.message
    }
}

onMounted(fetchBooks)
</script>

<template>
    <h1>Böcker</h1>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="success">{{ message }}</p>
    <div class="books-layout">
        <BookForm @add-book="addBook" />
        <BookList :books="books" @delete-book="deleteBook" />
    </div>
</template>

<style scoped>
.books-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: start;
}

.error {
    color:  #FFC9C9;
    font-weight: bold;
}

.success {
    color: #B7F0CD;
    font-weight: bold;
}

@media (max-width: 700px) {
    .books-layout {
        grid-template-columns: 1fr;
    }
}
</style>