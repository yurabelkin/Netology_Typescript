interface Book {
    id: string,
    title: string,
    description: string,
    authors: string,
    favorite: string,
    fileCover: string,
    fileName: string,
    fileBook: string,
}

abstract class BooksRepository {
    abstract createBook(book: Book): void
    abstract getBook(id: number): Book
    abstract getBooks(): Book[]
    abstract updateBook(id: number, updatedBook: Book): void
    abstract deleteBook(id: number): void
}