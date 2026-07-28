<template>
  <main class="showcase py-4">
    <section class="hero p-4 p-md-5 mb-4 text-white rounded-4">
      <p class="eyebrow text-uppercase mb-2">Cloud-powered catalogue</p>
      <h1 class="display-5 fw-bold">NoMash Library Showcase</h1>
      <p class="lead mb-4">
        A curated collection assembled live by a Cloud Function from Firestore.
      </p>
      <button
        type="button"
        class="btn btn-light btn-lg"
        :disabled="loading"
        @click="loadShowcase"
      >
        {{ loading ? 'Curating collection...' : 'Refresh showcase' }}
      </button>
    </section>

    <div v-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <div v-if="loading && !showcase" class="loading-panel text-center p-5 rounded-4">
      <div class="spinner-border text-primary mb-3" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mb-0">Asking the cloud curator for today’s collection…</p>
    </div>

    <template v-if="showcase">
      <section class="row g-4 mb-4" aria-label="Library statistics">
        <div class="col-sm-6 col-lg-4">
          <div class="stat-card h-100 p-4 rounded-4">
            <p class="text-muted mb-1">Books available</p>
            <p class="display-3 fw-bold mb-0">
              {{ showcase.statistics.totalBooks }}
            </p>
          </div>
        </div>

        <div class="col-sm-6 col-lg-4">
          <div class="stat-card h-100 p-4 rounded-4">
            <p class="text-muted mb-1">Catalogued ISBNs</p>
            <p class="display-3 fw-bold mb-0">
              {{ showcase.statistics.booksWithIsbn }}
            </p>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="source-card h-100 p-4 rounded-4">
            <p class="mb-2">Live data source</p>
            <h2 class="h4 mb-1">{{ showcase.source }}</h2>
            <p class="small mb-0">{{ formattedTime }}</p>
          </div>
        </div>
      </section>

      <section v-if="showcase.featuredBook" class="featured-card p-4 p-md-5 mb-4 rounded-4">
        <span class="badge text-bg-warning mb-3">Featured Book of the Day</span>
        <p class="featured-label mb-2">Today’s curator pick</p>
        <h2 class="display-6 fw-bold">{{ showcase.featuredBook.name }}</h2>
        <p class="mb-0">ISBN: {{ showcase.featuredBook.isbn }}</p>
      </section>

      <section aria-labelledby="collection-heading">
        <div class="d-flex justify-content-between align-items-end mb-3">
          <div>
            <p class="eyebrow text-uppercase text-primary mb-1">Browse</p>
            <h2 id="collection-heading" class="mb-0">Complete Collection</h2>
          </div>
          <span class="text-muted">{{ showcase.books.length }} titles</span>
        </div>

        <p v-if="showcase.books.length === 0" class="empty-state p-5 text-center rounded-4">
          The Firestore books collection is currently empty.
        </p>

        <div v-else class="row g-3">
          <div
            v-for="(book, index) in showcase.books"
            :key="book.id"
            class="col-sm-6 col-lg-4"
          >
            <article class="book-card h-100 p-4 rounded-4">
              <span class="book-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <h3 class="h5 mt-3 mb-2">{{ book.name }}</h3>
              <p class="text-muted mb-0">ISBN: {{ book.isbn }}</p>
            </article>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import axios from 'axios'

const functionUrl =
  'https://australia-southeast1-fit5032-58833.cloudfunctions.net/libraryShowcase'

const showcase = ref(null)
const loading = ref(false)
const error = ref('')

const formattedTime = computed(() => {
  if (!showcase.value?.generatedAt) return ''
  return new Date(showcase.value.generatedAt).toLocaleString()
})

const loadShowcase = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await axios.get(functionUrl)
    showcase.value = response.data
  } catch (requestError) {
    console.error('Unable to load library showcase:', requestError)
    error.value =
      requestError.response?.data?.error ||
      'The cloud showcase is unavailable. Please try again.'
  } finally {
    loading.value = false
  }
}

onMounted(loadShowcase)
</script>

<style scoped>
.showcase {
  width: min(1100px, calc(100% - 2rem));
  margin: 0 auto 4rem;
}

.hero {
  background:
    radial-gradient(circle at top right, rgba(255, 255, 255, 0.2), transparent 34%),
    linear-gradient(135deg, #172a55, #6138a5 65%, #b93f82);
  box-shadow: 0 22px 55px rgba(34, 39, 82, 0.22);
}

.eyebrow,
.featured-label {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.loading-panel,
.empty-state {
  color: #526078;
  background: #f4f6fb;
  border: 1px solid #e1e6f0;
}

.stat-card {
  color: #162442;
  background: #eef3ff;
  border: 1px solid #dce5ff;
}

.source-card {
  color: #fff;
  background: #172a55;
}

.featured-card {
  color: #fff;
  background:
    radial-gradient(circle at 90% 20%, rgba(255, 255, 255, 0.2), transparent 28%),
    linear-gradient(135deg, #7044be, #d13f83);
  box-shadow: 0 18px 40px rgba(111, 66, 193, 0.24);
}

.book-card {
  position: relative;
  background: #fff;
  border: 1px solid #e3e7ef;
  box-shadow: 0 10px 24px rgba(31, 45, 72, 0.08);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.book-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 32px rgba(31, 45, 72, 0.14);
}

.book-number {
  color: #7044be;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.12em;
}
</style>
