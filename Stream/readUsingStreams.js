import fs from 'fs';


//create readable stream
//read the readMe.txt 
//read from a stream (chunks)
var myReadStream = fs.createReadStream('./readMe.txt');
var myReadStream2 = fs.createReadStream('./readMe.txt','utf8');

//read to a buffer(stream -> buffer)
//every time we recieve data event from the stream , then call the function
myReadStream.on('data',function(chunk){
    console.log('new chunk received');
    console.log(chunk);
})

myReadStream2.on('data',function(chunk){
    console.log('new chunk received(encoded)');
    console.log(chunk);
})



/*
The default highWaterMark (buffer size) for fs.createReadStream is 64 KB (65536 bytes).
If your file is smaller than that, it will be read in one go

*/


