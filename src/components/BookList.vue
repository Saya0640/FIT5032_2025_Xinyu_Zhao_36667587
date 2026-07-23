<template>
  <section class="mt-5">
    <div class="d-flex align-items-center justify-content-between mb-3">
      <div>
        <h2 class="mb-1">Manage All Books</h2>
        <p class="text-muted mb-0">Update or delete any book in Firestore.</p>
      </div>
      <button type="button" class="btn btn-outline-primary" :disabled="loading" @click="fetchBooks">
        {{ loading ? 'Loading...' : 'Refresh' }}
      </button>
    </div>

    <div v-if="errorMessage" class="alert alert-danger" role="alert">
      {{ errorMessage }}
    </div>

    <p v-if="loading" class="text-muted">Loading books...</p>
    <p v-else-if="allBooks.length === 0" class="text-muted">No books found.</p>

    <div v-else class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">ISBN</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in allBooks" :key="book.id">
            <td>
              <input
                v-if="editingId === book.id"
                v-model="editName"
                class="form-control"
                type="text"
                aria-label="Book name"
              />
              <span v-else>{{ book.name }}</span>
            </td>
            <td>
              <input
                v-if="editingId === book.id"
                v-model="editIsbn"
                class="form-control"
                type="number"
                aria-label="ISBN"
              />
              <span v-else>{{ book.isbn }}</span>
            </td>
            <td>
              <template v-if="editingId === book.id">
                <button
                  type="button"
                  class="btn btn-sm btn-success me-2"
                  @click="saveUpdate(book)"
                >
                  Save
                </button>
                <button type="button" class="btn btn-sm btn-secondary" @click="cancelUpdate">
                  Cancel
                </button>
              </template>
              <template v-else>
                <button
                  type="button"
                  class="btn btn-sm btn-warning me-2"
                  @click="startUpdate(book)"
                >
                  Update
                </button>
                <button type="button" class="btn btn-sm btn-danger" @click="deleteBook(book)">
                  Delete
                </button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-5">
      <h2 class="mb-1">Query Demonstration</h2>
      <p class="text-muted">
        ISBN &gt; 1000, ordered by ISBN ascending, limited to 5 results.
      </p>

      <p v-if="!loading && queriedBooks.length === 0" class="text-muted">
        No matching books found.
      </p>

      <ol v-else class="list-group list-group-numbered">
        <li
          v-for="book in queriedBooks"
          :key="book.id"
          class="list-group-item d-flex justify-content-between align-items-center"
        >
          <span>{{ book.name }}</span>
          <span class="badge bg-primary rounded-pill">ISBN: {{ book.isbn }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<script>
import { onMounted, ref } from 'vue'
import db from '../firebase/init.js'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore'

export default {
  setup() {
    const allBooks = ref([])
    const queriedBooks = ref([])
    const loading = ref(false)
    const errorMessage = ref('')
    const editingId = ref(null)
    const editName = ref('')
    const editIsbn = ref('')

    const fetchBooks = async () => {
      loading.value = true
      errorMessage.value = ''

      try {
        const allBooksQuery = query(collection(db, 'books'), orderBy('isbn', 'asc'))
        const filteredBooksQuery = query(
          collection(db, 'books'),
          where('isbn', '>', 1000),
          orderBy('isbn', 'asc'),
          limit(5)
        )

        const [allBooksSnapshot, filteredBooksSnapshot] = await Promise.all([
          getDocs(allBooksQuery),
          getDocs(filteredBooksQuery)
        ])

        allBooks.value = allBooksSnapshot.docs.map((bookDocument) => ({
          id: bookDocument.id,
          ...bookDocument.data()
        }))

        queriedBooks.value = filteredBooksSnapshot.docs.map((bookDocument) => ({
          id: bookDocument.id,
          ...bookDocument.data()
        }))
      } catch (error) {
        console.error('Error fetching books:', error)
        errorMessage.value = `Unable to retrieve books: ${error.message}`
      } finally {
        loading.value = false
      }
    }

    const startUpdate = (book) => {
      editingId.value = book.id
      editName.value = book.name
      editIsbn.value = String(book.isbn)
    }

    const cancelUpdate = () => {
      editingId.value = null
      editName.value = ''
      editIsbn.value = ''
    }

    const saveUpdate = async (book) => {
      const trimmedName = editName.value.trim()
      if (!trimmedName) {
        window.alert('Book name cannot be empty.')
        return
      }

      const isbnValue = editIsbn.value
      const isbnNumber = Number(isbnValue)
      if (isbnValue === '' || isbnValue === null || !Number.isFinite(isbnNumber)) {
        window.alert('ISBN must be a valid number.')
        return
      }

      try {
        await updateDoc(doc(db, 'books', book.id), {
          name: trimmedName,
          isbn: isbnNumber
        })
        cancelUpdate()
        window.alert('Book updated successfully!')
        await fetchBooks()
      } catch (error) {
        console.error('Error updating book:', error)
        window.alert(`Unable to update book: ${error.message}`)
      }
    }

    const deleteBook = async (book) => {
      const confirmed = window.confirm(`Are you sure you want to delete "${book.name}"?`)
      if (!confirmed) return

      try {
        await deleteDoc(doc(db, 'books', book.id))
        window.alert('Book deleted successfully!')
        await fetchBooks()
      } catch (error) {
        console.error('Error deleting book:', error)
        window.alert(`Unable to delete book: ${error.message}`)
      }
    }

    onMounted(fetchBooks)

    return {
      allBooks,
      queriedBooks,
      loading,
      errorMessage,
      editingId,
      editName,
      editIsbn,
      fetchBooks,
      startUpdate,
      cancelUpdate,
      saveUpdate,
      deleteBook
    }
  }
}
</script>
