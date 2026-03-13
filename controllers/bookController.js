// controllers contain actual api logic 

import Book from "../models/Book.js";

export const getBooks = async (req, res )=> {
   try {
      const books = await Book.find();
      res.json(books)
   } catch (error) {
      res.status(500).json({ message: error.message });
   }
}

export const getBookById = async (req, res) => {
   const book = await Book.findById(req.params.id);

   res.json(book);
};

export const createBook = async (req, res) => {
   const book = await Book.create(req.body);

   res.status(201).json(book);
}

export const updateBook = async (req, res) => {
   const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

   res.json(book);
};

export const deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);

  res.json({ message: "Book deleted" });
};