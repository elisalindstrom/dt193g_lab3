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
        <h2>Mina böcker</h2>
        <div class="card-grid">
            <article v-for="book in books" :key="book._id" class="card">
                <h3>{{ book.title }}</h3>
                <p>Författare: {{ book.author }}</p>
                <p>Utgivningsår: {{ book.releaseYear }}</p>
                <p>{{ book.completed ? 'Läst' : 'Inte läst' }}</p>

                <button @click="$emit('delete-book', book._id)">Ta bort</button>
            </article>
        </div>
    </section>
</template>

<style scoped>
.card-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    line-height: 1.4;
}

.card {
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

.card button {
    align-self: flex-end;
}
</style>