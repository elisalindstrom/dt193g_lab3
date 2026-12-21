<script setup>
defineProps({
    books: {
        type: Array,
        required: true
    }
})

defineEmits(['delete-book'])
</script>

<template>
    <section>
        <article v-for="book in books" :key="book._id" class="card">
            <h2>{{ book.title }}</h2>
            <p>Författare: {{ book.author }}</p>
            <p>Utgivningsår: {{ book.releaseYear }}</p>
            <p>{{ book.completed ? 'Läst' : 'Inte läst' }}</p>

            <button @click="$emit('delete-book', book._id)">Ta bort</button>
        </article>
    </section>
</template>

<style scoped>
section {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
    margin-top: 1rem;
    line-height: 1.4;
}

article {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    height: 100%;
    border: 1px solid #fcfaf873;
    box-shadow: 0 4px 12px #00000059;
    border-radius: 6px;
    padding: 1rem;
}

h2 {
    font-size: 20px;
}

p {
    margin-bottom: 0.6rem;
}
</style>