const fs = require('fs')

// const data = '\n this used for append  using async'

// fs.appendFile('write.txt', data, (err) => {
//     if (err) {
//         return
//     }
//     console.log('complete');

// })


fs.writeFile('write.txt', '\n new data \n', { flag: 'a' }, (err) => {
    if (err) {
        return
    }
    console.log("complete");

})