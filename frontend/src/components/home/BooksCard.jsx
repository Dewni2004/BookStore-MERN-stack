import React from "react";

const BooksCard = ({ books }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {books.map((book, index) => (
        <div key={index} className="p-4 border rounded shadow">
          <h2 className="text-xl font-bold">{book.title}</h2>
          <p>Author: {book.author}</p>
          <p>Year: {book.publishYear}</p>
        </div>
      ))}
    </div>
  );
};

export default BooksCard; // ✅ make sure this is here
