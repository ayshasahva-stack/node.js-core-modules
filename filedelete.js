const fs=require('fs')

fs.unlink('read.txt',(err)=>{
    if(err){
        return
    }
    console.log('complete deletion');
    
})
