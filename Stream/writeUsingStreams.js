import fs from 'fs';



var myReadStream = fs.createReadStream('./readMe.txt');
//write stream
var myWriteStream = fs.createWriteStream('./writeMe.txt');

myReadStream.on('data',function(chunk){
    console.log('new chunk received');
    // console.log(chunk);
    //write the chunk
    myWriteStream.write(chunk);
})

//now write this data

/*
If you call fs.writeFile(chunk) 
inside a loop or stream, 
it will overwrite the file each time unless 
you manually manage appending or file position.
*/

/*
fs.createWriteStream is designed for streaming
It keeps the file open and writes each chunk sequentially.
It handles buffering, ordering, and performance automatically.
It’s optimized for large files and continuous data.
*/
