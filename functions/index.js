const {setGlobalOptions} = require("firebase-functions");
const {onRequest} = require("firebase-functions/v2/https");
const admin = require("firebase-admin");

admin.initializeApp();

setGlobalOptions({maxInstances: 10});

exports.countBooks = onRequest({cors: true}, async (request, response) => {
  try {
    const booksCollection = admin.firestore().collection("books");
    const snapshot = await booksCollection.get();

    response.status(200).json({count: snapshot.size});
  } catch (error) {
    console.error("Error counting books:", error);
    response.status(500).json({error: "Unable to count books"});
  }
});

const showcaseOptions = {
  region: "australia-southeast1",
  cors: true,
};

exports.libraryShowcase = onRequest(
    showcaseOptions,
    async (request, response) => {
      try {
        const booksCollection = admin.firestore().collection("books");
        const snapshot = await booksCollection.get();
        const books = snapshot.docs.map((bookDocument) => {
          const data = bookDocument.data();
          const isbn = data.isbn === undefined || data.isbn === null ?
            "Not provided" :
            data.isbn;

          return {
            id: bookDocument.id,
            name: String(data.name || "Untitled Book"),
            isbn,
          };
        });

        books.sort((firstBook, secondBook) => {
          return firstBook.name.localeCompare(secondBook.name);
        });

        const dayNumber = Math.floor(Date.now() / 86400000);
        const featuredBook = books.length > 0 ?
          books[dayNumber % books.length] :
          null;
        const booksWithIsbn = books.filter((book) => {
          return book.isbn !== "Not provided";
        }).length;

        response.status(200).json({
          success: true,
          title: "NoMash Library Showcase",
          message: "Discover your next great read.",
          statistics: {
            totalBooks: books.length,
            booksWithIsbn,
          },
          featuredBook,
          books,
          generatedAt: new Date().toISOString(),
          source: "Cloud Firestore",
        });
      } catch (error) {
        console.error("Unable to create library showcase:", error);
        response.status(500).json({
          success: false,
          error: "Unable to load the library showcase",
        });
      }
    },
);
