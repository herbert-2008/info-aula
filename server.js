const express = require('express')
const api = express()
const { MongoClient } = require('mongodb')
const dotenv =  require('dotenv')
dotenv.config()
const url = process.env.DATEBASE_URL
const ObjectId = require('mongodb').ObjectId
const client = new MongoClient(url)
let collection

api.set('view engine', 'ejs')
api.use(express.urlencoded({extended:true}))

api.get('index', (req, res)=>{
    res.render('index.ejs')
})
//cadastrar um novo usuario

api.post("show", async (req, res)=>{
    await collection.insertOne({
        nome:req.body.nome,
        email:req.body.email,
    
    })
    res.redirect("/show")
})

api.get("/show", async (req, res)=>{
    const registro = await collection.find().toArray()
    // visualizar o restro no show.ejs
    res.redirect("/show", {registro})
})

api.post("/edit/:id", async(req, res)=>{ //function do servidor
    await collection.updateOne({_id: new ObjectId(req.params.id)}, // Banco de dados 
    {$set:{
        nome:req.body.nome,
        email:req.body.email
    }})
    res.redirect("/show")
})
//visualizar o editor
const crud = await collection.findOne({ _id: new ObjectId(req.params.id) })
//delete
api.get('/delete/:id', async (req, res)=>{
    await collection.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect('/show')
})
//criar o servidor e iniciar o servidor e o banco 
// Conecta ao banco e so depois sobe o servidor

async function iniciar() {
   await client.connect()
   const db = client.db("pessoa")
   collection = db.collection("crud")
   console.log("Conectado ao MongoDB")


   const porta = process.env.PORT || 3000
   api.listen(porta, function () {
       console.log("meu servidor esta na porta " + porta)
   })
}
