
export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  pdfPath: string;
  category: string;
  year: number;
};

type BookInput = Omit<Book, "id" | "coverUrl" | "pdfPath"> & {
  isbn: string;
};

const bookData: BookInput[] = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    description: "Learn how to write clean and maintainable code.",
    category: "Programming",
    year: 2008,
    isbn: "9780132350884",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "Build good habits and break bad ones.",
    category: "Self Development",
    year: 2018,
    isbn: "9780735211292",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt, David Thomas",
    description: "Practical techniques for software developers.",
    category: "Programming",
    year: 2019,
    isbn: "9780135957059",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    description: "Improve your focus and productivity.",
    category: "Productivity",
    year: 2016,
    isbn: "9781455586691",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    description: "Understand how people think about money.",
    category: "Finance",
    year: 2020,
    isbn: "9780857197689",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    description: "A story about dreams and personal destiny.",
    category: "Fiction",
    year: 1988,
    isbn: "9780061122415",
  },
  {
    title: "1984",
    author: "George Orwell",
    description: "A dystopian novel about surveillance and control.",
    category: "Fiction",
    year: 1949,
    isbn: "9780451524935",
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    description: "A novel about justice, empathy and prejudice.",
    category: "Fiction",
    year: 1960,
    isbn: "9780061120084",
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A classic story of wealth and the American dream.",
    category: "Fiction",
    year: 1925,
    isbn: "9780743273565",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    description: "Explore the history of humankind.",
    category: "History",
    year: 2011,
    isbn: "9780062316097",
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    description: "Discover how human thinking and decisions work.",
    category: "Psychology",
    year: 2011,
    isbn: "9780374533557",
  },
  {
    title: "The Power of Habit",
    author: "Charles Duhigg",
    description: "Learn the science behind everyday habits.",
    category: "Self Development",
    year: 2012,
    isbn: "9780812981605",
  },
  {
    title: "Start with Why",
    author: "Simon Sinek",
    description: "Understand the importance of purpose in leadership.",
    category: "Business",
    year: 2009,
    isbn: "9781591846444",
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    description: "Ideas for building innovative businesses.",
    category: "Business",
    year: 2014,
    isbn: "9780804139298",
  },
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    description: "Build and test business ideas efficiently.",
    category: "Business",
    year: 2011,
    isbn: "9780307887894",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    description: "An introduction to financial thinking.",
    category: "Finance",
    year: 1997,
    isbn: "9781612680194",
  },
  {
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    description: "A fantasy adventure featuring Bilbo Baggins.",
    category: "Fantasy",
    year: 1937,
    isbn: "9780547928227",
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    description: "A science fiction story set on the planet Arrakis.",
    category: "Science Fiction",
    year: 1965,
    isbn: "9780441172719",
  },
  {
    title: "The Martian",
    author: "Andy Weir",
    description: "An astronaut struggles to survive on Mars.",
    category: "Science Fiction",
    year: 2011,
    isbn: "9780553418026",
  },
  {
    title: "Educated",
    author: "Tara Westover",
    description: "A memoir about education and personal transformation.",
    category: "Biography",
    year: 2018,
    isbn: "9780399590504",
  },
];

export const books: Book[] = bookData.map((book, index) => {
  const number = String(index + 1).padStart(2, "0");

  return {
    id: `book-${number}`,
    title: book.title,
    author: book.author,
    description: book.description,
    category: book.category,
    year: book.year,
    coverUrl: `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`,
    pdfPath: `/pdfs/book-${number}.pdf`,
  };
});
