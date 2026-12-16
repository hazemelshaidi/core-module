//email Exists

const http = require ('http')
const fs = require ('fs')
const path = require('path')
const { json } = require('stream/consumers')
const DB = path.join(__dirname,"user.json")



const readuser = ()=>
    JSON.parse(fs.readFileSync(DB,{encoding:'utf8'}))


const saveuser = (users)=>{
    fs.writeFileSync(DB,JSON.stringify(users))}





const server = http.createServer((req,res)=>{
    if(req.url=="/adduser" && req.method=="POST"){
   let body = ' '
    req.on('data',(chunk)=>(body+=chunk))
    req.on('end',()=>{

        const user = JSON.parse(body)
        const users = readuser()

        if(users.find((u)=>u.email === user.email)){
       res.writeHead(409)
       return res.end("emailExaits")
        }
    user.id = Date.now()
    users.push(user)
    saveuser(users)
    res.writeHead(201)
    res.end(JSON.stringify(user))
        
    })
    }
    
    
    
    
    console.log(req.url ,req.method)
 
})

const port = 3001
server.listen(port,()=>{
    console.log('server is running on port',port);
    
})
