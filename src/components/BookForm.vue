<script setup>
import { ref } from 'vue';

const emit = defineEmits(['add-book'])

const title = ref('')
const author = ref('')
const releaseYear = ref('')
const completed = ref(false)

function handleSubmit() {
    emit('add-book', {
        title: title.value.trim(),
        author: author.value.trim(),
        releaseYear: Number(releaseYear.value),
        completed: Boolean(completed.value)
    })

    title.value = ''
    author.value = ''
    releaseYear.value = ''
    completed.value = false
}
</script>

<template>
    <section>
        <h2>Lägg till en bok</h2>
        <form @submit.prevent="handleSubmit">
            <label>Titel
                <input v-model="title" type="text" required />
            </label>

            <label>Författare
                <input v-model="author" type="text" required />
            </label>

            <label>Utgivningsår
                <input v-model="releaseYear" type="number" required />
            </label>

            <label class="checkbox-row">
                <input v-model="completed" type="checkbox" />
                Jag har läst boken
            </label>

            <button type="submit">Lägg till</button>
        </form>
    </section>
</template>

<style scoped>
form {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 1rem;
    border: 1px solid #fcfaf873;
    box-shadow: 0 4px 12px #00000059;
    border-radius: 6px;
}

h2 {
    font-size: 20px;
}

label {
    display: block;
}

input[type='text'],
input[type='number'] {
    width: 100%;
    padding: 0.8rem;
    min-height: 44px;
    font-size: 18px;
    border: 1px solid #D9D9D9;
    cursor: text;
    margin-top: 1px;
    margin-bottom: 0.9rem;
}

input[type='checkbox'] {
    width: 1rem;
    height: 1rem;
    border: 1px solid #D9D9D9;
}

.checkbox-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
}
</style>