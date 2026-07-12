//------------------------------------------------Request Response Model----------------------------------------------- 

/*

var http = require('http');

var server = http.createServer(function(req,res){

    res.end("Hello world Ismail");
});

server.listen(5000);
console.log("Server run success");

*/

//--------------------------------------------- How Request Response Model Works in -------------------------------------------------- 

/*

var http = require('http');
var server = http.createServer(function(req,res){

if(req.url=="/"){
    res.writeHead(200,{'Content-Type':'text/html'})
    res.write('<h1>This Home Page</h1>')
    res.end();
}
else if (req.url=="/about"){
    res.writeHead(200,{'Content-Type':'text/html'})
    res.write('<h1>This is About page</h1>')
    res.end();

}
else if(req.url=="/content"){
    res.writeHead(200,{'Content-Type':'text/html'})
    res.write('<h1>This is Content page</h1>')
    res.end();

}

});
server.listen(5000);
console.log("Server run success");


*/


//----------------------------------------7 Understanding Http Client------------------------------------------------------- 
//---------------------------------8 Understanding Package Json file-------------------------------------------------------------- 
//------------------------------------9 URL Module----------------------------------------------------------- 

const { write } = require('fs');
var http = require('http');
var URL = require('url');

var Server = http.createServer(function(req,res){

    var MyUrl ="https://www.youtube.com/watch?v=xgvFe-ID8pk";
    var Myurlobj = URL.parse(MyUrl);
    myHostname = Myurlobj.host;
    myPathName = Myurlobj.path;
    myscearch = Myurlobj.search;

    res.writeHead(200,{'content-type':'html/text'})

    res.write(myPathName);
    res.end();
    

})
Server.listen(8000);
console.log("run success");


//--------------------------------------10 Getting Started With FS Module--------------------------------------------------------- 
//----------------------------------------11 Understanding Synchronous Asynchronous------------------------------------------------------- 

//----------------------------------------12 Understanding Synchronous Asynchronous------------------------------------------------------- 
//---------------------------------------13 Understanding fs modules method-------------------------------------------------------- 

