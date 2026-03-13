// desiging schema for book collection

const bookSchema = new mongoose.Schema({
   title: {
      type: String,
      required: true
   },
   author: {
      type: String,
      required: true
   },
   price: {
      type: Number,
   }
});

const Book = mongoose.model("Book", bookSchema);

export default Book;