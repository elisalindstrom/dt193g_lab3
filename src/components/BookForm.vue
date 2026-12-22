<script setup>
import { ref } from 'vue';

const emit = defineEmits(['add-book'])

const title = ref('')
const author = ref('')
const releaseYear = ref('')
const completed = ref(false)
const errors = ref({})

function handleSubmit() {
    errors.value = {}

    // Validering
    if (!title.value.trim()) {
        errors.value.title = 'Fyll i bokens titel'
    }

    if (!author.value.trim()) {
        errors.value.author = 'Fyll i bokens författare'
    }

    if (!String(releaseYear.value).trim()) {
        errors.value.releaseYear = 'Fyll i bokens utgivningsår'
    }

    // Return om minst ett fel
    if (Object.keys(errors.value).length > 0) {
        return
    }

    // Lägg till objektet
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
            <div class="field">
                <label>Titel
                    <input v-model="title" type="text" />
                </label>
                <p v-if="errors.title" class="error">{{ errors.title }}</p>
            </div>

            <div class="field">
                <label>Författare
                    <input v-model="author" type="text" />
                </label>
                <p v-if="errors.author" class="error">{{ errors.author }}</p>
            </div>

            <div class="field">
                <label>Utgivningsår
                    <input v-model="releaseYear" type="number" />
                </label>
                <p v-if="errors.releaseYear" class="error">{{ errors.releaseYear }}</p>
            </div>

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
    gap: 1rem;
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
    margin-top: 2px;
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

.error {
    color: #FFC9C9;
    margin-top: 2px;
    margin-bottom: 0;
}
</style>