const express = require('express')
const router = express.Router()
const controller = require('../controllers/bookController')

router.get('/',controller.home)
router.get('/add',controller.addPage)
router.post('/add',controller.addBook)
router.get('/list',controller.listBooks)
router.get('/search',controller.searchPage)
router.post('/search',controller.searchBook)
router.get('/delete/:id',controller.deleteBook)

module.exports = router
