<template>
  <div>
    <h1>Add Book</h1>
    <form class="mb-4" @submit.prevent="addBook">
      <div class="mb-3">
        <label class="form-label" for="isbn">ISBN:</label>
        <input id="isbn" v-model="isbn" class="form-control" type="text" required />
      </div>
      <div class="mb-3">
        <label class="form-label" for="name">Name:</label>
        <input id="name" v-model="name" class="form-control" type="text" required />
      </div>
      <button class="btn btn-primary" type="submit">Add Book</button>
    </form>

    <BookList ref="bookList" />
  </div>
</template>

<script>
import { ref } from 'vue'
import db from '../firebase/init.js'
import { addDoc, collection } from 'firebase/firestore'
import BookList from '../components/BookList.vue'

export default {
  components: {
    BookList
  },

  setup() {
    const isbn = ref('')
    const name = ref('')
    const bookList = ref(null)

    const addBook = async () => {
      try {
        const isbnNumber = Number(isbn.value)
        if (Number.isNaN(isbnNumber)) {
          window.alert('ISBN must be a valid number')
          return
        }

        await addDoc(collection(db, 'books'), {
          isbn: isbnNumber,
          name: name.value.trim()
        })
        isbn.value = ''
        name.value = ''
        window.alert('Book added successfully!')
        await bookList.value?.fetchBooks()
      } catch (error) {
        console.error('Error adding book:', error)
        window.alert(`Unable to add book: ${error.message}`)
      }
    }

    return {
      isbn,
      name,
      bookList,
      addBook
    }
  }
}
</script>
