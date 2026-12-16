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
  const id = Number(req.url.split("/")[2])
  
  
  //email exists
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
  //id  
    else if (req.url.startsWith("/users/") && req.method=="PATCH"){

        let body = ' '
    req.on('data',(chunk)=>(body+=chunk))
    req.on('end',()=>{
         const data = JSON.parse(body)
        const users = readuser()
        const i = users.findIndex((u)=> u.id ===id)
        if (i ==-1){
            res.writeHead(404)
            return res.end("NOT FOUND")
        }
users [i] = {...users[i], ...data}
saveuser(users)
res.writeHead(200)
res.end(JSON.stringify(users[i]))

    })
    }
//delet
    else if (req.url.startsWith("/users/") && req.method=="DELET"){

        const users = readuser()
        const newArray = users.filter((u)=> u.id !==id)

          if (newArray.length === users.length){
        res.writeHead(404)
        return res.end("not find")
    }
    saveuser(newArray)
    res.writeHead(204)
    res.end()
    console.log(req.url ,req.method)
    }
    //get
  else if (req.url == "/users" && req.method=="GET"){

    res.setHeader("content-type","application/json")
    res.end(JSON.stringify(readuser()))



  }
  else{
    res.writeHead(404)
     res.end(JSON.stringify({message :"ROUTE NOT FOUND"}))
  }
 
})

const port = 3001
server.listen(port,()=>{
    console.log('server is running on port',port);
    
})
