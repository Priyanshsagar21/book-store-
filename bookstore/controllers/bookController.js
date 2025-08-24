const Book = require('../models/book')

exports.home = (req,res)=>{
    res.render('index')
}

exports.addPage = (req,res)=>{
    res.render('add')
}

exports.addBook = async (req,res)=>{
    const {title,author,price} = req.body
    await Book.create({title,author,price})
    res.redirect('/list')
}

exports.listBooks = async (req,res)=>{
    const books = await Book.find()
    res.render('list',{books})
}

exports.searchPage = (req,res)=>{
    res.render('search',{books:[]})
}

exports.searchBook = async (req,res)=>{
    const query = req.body.title
    const books = await Book.find({title:new RegExp(query,'i')})
    res.render('search',{books})
}

exports.deleteBook = async (req,res)=>{
    const {id} = req.params
    await Book.findByIdAndDelete(id)
    res.redirect('/list')
}
