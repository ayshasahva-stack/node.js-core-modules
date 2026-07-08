const fs=require('fs')


// using sync
// const data='hello world'

// fs.writeFileSync('write.txt',data)

// using async

const new_data='this text is writed using asynchronous'

fs.writeFile('write.txt',new_data,(err)=>{
    if(err){
        return
    }
    console.log('completed');
    
})