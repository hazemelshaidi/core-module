const path = require('path')

// function log() {
//     console.log({"file":__filename , "dir": __dirname});
    
    
// }
// log();
 
// function getpath(p) {
//     return path.basename(p)
    
// }
// console.log(getpath("D:\\znu\\exam\\first dart\\course\\course\\assiment\\assiment.js"));


// function getformat(f) {
//     return path.format(f)
    
// }

// console.log(getformat({ dir:"/folder", name:"app", ext:".js"}
// ));

// const mypath = path.resolve('assiment.js')


// onfunction getext(mypath) {
//     return path.extname(mypath)
    
// }
// console.log(getext(mypath));


// const mypath = path.resolve('assiment.js')

// function getparse(mypath) {
//     return path.parse(mypath)
    
// }

// console.log(getparse(mypath));





// const mypath = path.resolve('assiment.js')

// function getabsolute(mypath) {
//     return path.isAbsolute(mypath)
// }

// console.log(getabsolute(mypath));


// const mypath = path.resolve('assiment.js')
// function getjoin(mypath) {
//     return path.join(mypath)
    
// }
// console.log(path.parse(mypath)); //details

// console.log(getjoin(mypath));


// const mypath = path.resolve('assiment.js')

// function getrealtiv(mypath) {
//     return path.resolve(mypath )
    
// }
// console.log(getrealtiv("assiment.js"));



// function jointwo(p1,p2) {
//     return path.join(p1,p2)

// }
// console.log(jointwo("/folder1","folder2/file.txt"));




// const fs = require ('fs');



// fs.mkdir ('file1', (error)=>{
//     console.log(error.message ?? error);
    
// }
// );

// fs.rmdir('file1',(error)=>{
// if (error) {
//     console.log(error.message);

    
// }
// else {
//     console.log("folder deleted");
    
// }
    
// } )





// const {EventEmitter} = require ('events')
// const events = new EventEmitter()

// events.("start" ,(user)=>{
//     console.log(`hi ${user} Welcome event triggered!`);
    
// })
// events.emit("start","hazem")


//  const {EventEmitter} = require ('events')
//  const events = new EventEmitter()


//  events.on("login", (user)=>{
//     console.log(`User logged in:${user} `);
    
//  })
//  events.emit("login", 'ahmed')



const fs = require('fs')

const mypath = path.resolve("file.txt")

// async function readtofile() {
//   try {
//      const data = await fs.readFile(mypath, {encoding:"utf8"},)
//      console.log("the file content =>", data);
     
//   } catch (error) {
//     console.log(error.message);
    
//   }  
    
// }

// readtofile();

// async function wrtiteToFile(mypath) {

//    try {
//     await fs.writeFile(mypath ,"Async save") 
    
    
//    } catch (error) {
//     console.log(error.message);
    
//    }
// }
// wrtiteToFile(mypath);
 
// const os = require('os')

// function getarchitecture() {
//    return {
//     platform: os.platform(),
//    Arch : os.arch(),
//    };
   
// }
// console.log(getarchitecture());



// const readstream = fs.createReadStream(mypath,{encoding:'utf-8'})
// let data = ''
// readstream.on('data',(chunck)=>{
// data = data +chunck
// console.log(data);

// })

// readstream.on('end',()=>{
//    console.log("Finished reading the file.");
   
// })

// readstream.on("error", (error) => {
//   console.log(error.message??error);
  
// });


// const readstream = fs.createReadStream(mypath,{encoding:'utf-8'})
// const writestream = fs.createWriteStream('./file2.txt')

// readstream.on('data', (chunk)=>{
//    writestream.write(chunk)
// })

// readstream.on('end',()=>{
//    console.log("File copied successfully.");
   
// })

// readstream.on('error',(error)=>{
//    console.log(error.message??error);
   
// })

// writestream.on('error',(error)=>{
//    console.log(error.message??error);
   
// })




