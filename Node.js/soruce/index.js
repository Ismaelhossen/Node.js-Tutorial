var fs = require('fs');
var http = require('http');

var server = http.createServer(function(req,res){

    if(req.url=="/"){
        let data = fs.readFileSync('home.html','utf8')
        res.end(data)

    }
    else if(req.url=="/about"){
        let data = fs.readFileSync('about.html','utf8')
        res.end(data)

    }
    else if(req.url=="/content"){
        let data = fs.readFileSync('content.html','utf8')
        res.end(data)
        
    } 
    else if(req.url=="/trems"){
        let data = fs.readFileSync('trems.html','utf8')
        res.end(data)
        
    }  
 
})
server.listen(8080);
console.log("server run success");
