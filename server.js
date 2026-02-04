const express = require('express');
const app = express();
const path=require('node:path');
const fs=require("node:fs");
const PORT = 3000;
app.use(express.json());

let books = [
  {
    id: 1,
    title: "Simyacı",
    author: "Paulo Coelho",
    year: 1988,
    genre: "Felsefi Roman",
    price: 85,
    stock: 12
  },
  {
    id: 2,
    title: "Sapiens: İnsan Türünün Kısa Bir Tarihi",
    author: "Yuval Noah Harari",
    year: 2011,
    genre: "Tarih / Bilim",
    price: 150,
    stock: 6
  }
];


const filePath="book.json";
const readData = ()=>{
    const jsonData=fs.readFileSync(filePath);
    return  JSON.parse(jsonData);
}

const writeData=(books)=>{
    fs.writeFileSync(filePath,JSON.stringify(books,null,2));
}
// Tüm Kayıtları Getirme 
app.get("/api/books", (req, res) => {
const data= readData();
res.json(data);
});
// Tek Kayıt Getirme 
app.get("/api/books/:bookId",(req,res)=>{
    const {bookId}=req.params;
    let books=readData();
    books=books.filter((book)=>book.id==Number(bookId));
    res.status(200).json(books);

});
// Yeni Kitap Kaydetme 
app.post("/api/books",(req,res) =>{
    const books=readData();
    const newBooks=[...books,req.body];
    writeData(newBooks);
    res.json(newBooks);
});
//Id göre kitabı güncelleme 
app.put("/api/books/:bookId", (req, res) => {
  const { bookId } = req.params;
  const { author } = req.body;

  let books = readData();
  const findBook = books.find(book => book.id === Number(bookId));

  if (!findBook) {
    return res.status(404).json({
      success: false,
      message: "Kitap Bulunamadı"
    });
  }

  books = books.map(book => {
    if (book.id === Number(bookId)) {
      return {
        ...book,
        author: author
      };
    }
    return book;
  });

  writeData(books);

  res.json({
    success: true,
    book: books.find(book => book.id === Number(bookId))
  });
});

//Silme İşlemi
app.delete("/api/books/:bookId",(req,res)=>{
    const {bookId}=req.params;
    let books=readData();
    books=books.filter((book)=>book.id!==Number(bookId));
    writeData(books);
      res.json({success: true, message: "Kitap silindi", books: books
    
  });

});

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor`);
});