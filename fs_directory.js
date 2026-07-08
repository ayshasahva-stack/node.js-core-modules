const fs=require('fs')

//1. to create directory


// fs.mkdir('myFolder',(err)=>{
//     if(err){
//         console.log('error');
//         return
//     }
//     console.log('completee');
    
// })

// fs.mkdir('public/images',{recursive:true},(err)=>{
//     if(err){
//         console.log('error');
//         return
//     }
//     console.log('completee');
// })

// 2.to read directory

// fs.readdir('renamed',(error,files)=>{
// if(error){
//         console.log('error');
//         return
//     }
//     console.log(files);
// })

// 3.reaname a folder

// fs.rename('myFolder','renamed',(err)=>{
//     if(err){
//         console.log('error');
//         return
//     }
//     console.log('completee');
// })

//4. delete

// fs.rm('public',{recursive:true},(err)=>{
//     if(err){
//         console.log('error');
//         return
//     }
//     console.log('completee');
// })