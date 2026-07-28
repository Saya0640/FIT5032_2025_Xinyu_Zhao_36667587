<template>
  <section class="py-4">
    <h1>Get All Book API</h1>
    <p class="text-muted">All books are displayed below in JSON format.</p>

    <pre class="api-response"><code>{{ formattedResponse }}</code></pre>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import authors from '@/assets/json/authors.json'

const apiResponse = {
  success: true,
  data: {
    books: authors.flatMap((author) =>
      author.famousWorks.map((book) => ({
        title: book.title,
        year: book.year,
        author: author.name
      }))
    )
  }
}

const formattedResponse = computed(() => JSON.stringify(apiResponse, null, 2))
</script>

<style scoped>
.api-response {
  max-height: 70vh;
  margin-top: 1rem;
  padding: 1.25rem;
  overflow: auto;
  color: #f8f9fa;
  background: #212529;
  border-radius: 0.5rem;
  white-space: pre-wrap;
}
</style>
