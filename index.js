
//---------------------------------------14 fs ready file ready html page-------------------------------------------------------- 


// var fs = require('fs');
// var http = require('http');

// var server = http.createServer(function(req,res){

//     if (req.url =="/"){

//         // asy

//         fs.readFile('home.html',function(error,data){

//             res.writeHead(200,{'content-type':'text/html'});
//             res.write(data);
//             res.end();
//         })
        
//     }


// }); 

// server.listen(8000);
// console.log("Server run success");


//-----------------------------------------15 fs read file Synchronous------------------------------------------------------ 


// var fs= require('fs');
// var http = require('http');

// var server = http.createServer(function(req,res){

//     if(req.url== "/"){

        
//     let mydata = fs.readFileSync('home.html');
//     res.writeHead(200,{'content-type':'text/html'});
//     res.write(mydata);
//     res.end();

//     }

    

// });

// server.listen(3000);
// console.log("Server run successfull");


//-----------------------------------------16 fs File Write Async------------------------------------------------------ 

 

// var fs = require('fs');
// var http = require('http');

// var server = http.createServer(function(req,res){

//    if(req.url =="/"){

//      fs.writeFile('demo.txt','My name is Ismail',function(error){

//         if(error){
//             res.writeHead(200,{'content-type':'text/html'});
//             res.write("fail");
//             res.end();
//         }
//         else{
//             res.writeHead(200,{'content-type':'text/html'});
//             res.write("success");
//             res.end();
//         }
//     })

//    }
// });
// server.listen(8000);
// console.log("run success");

 

//------------------------------------------17 fs File Write Sync----------------------------------------------------- 

/*
var fs = require('fs');
var http = require('http');
var server = http.createServer(function(req,res){

    if(req.url =="/"){


        let error = fs.writeFileSync('SyncDemo.txt','wolcome to sync')

     
        if(error){
            res.writeHead(200,{'content-type':'text/ismail'});
            res.write("File error");
            res.end();
        }
        else{
            res.writeHead(200,{'content-type':'text/ismail'});
            res.write("File success");
            res.end();
        }
    }

});
server.listen(3000);
console.log("run success");

*/

//------------------------------------------18 fs File Rename Async----------------------------------------------------- 
/*

var fs = require('fs');
var http = require('http');
var server = http.createServer(function(req,res){

     if(req.url =="/"){


         fs.rename('demo.txt','newdemo.txt',function(error){
            if(error){
                res.writeHead(200,{'content-type':'text/ismail'});
                res.write("File rename error");
                res.end();
            }
            else{
                res.writeHead(200,{'content-type':'text/ismail'});
                res.write("File rename success");
                res.end();
            }

        })
       
    }
});
server.listen(3000);
console.log("run success");

*/

//------------------------------------------19 fs File Rename Sync----------------------------------------------------- 

/*

var fs = require('fs');
var http = require('http');

var server = http.createServer(function(req,res){

    if(req.url == "/"){

       let error =  fs.renameSync('SyncDemo.txt','NewDemoSync.txt')
      
       if(error){
        res.writeHead(200,{'content-type':'Ismail/Liza'});
        res.write("File rename success");
        res.end();
       }
       else{
        res.writeHead(200,{'content-type':'Ismail/Liza'});
        res.write("File rename fail");
        res.end();
       }
    }

});
server.listen(8000);
console.log("server run success");

*/
//-------------------------------------------20 fs File Delete Async---------------------------------------------------- 
/*
var fs = require('fs');
var http = require('http');

var server = http.createServer(function(req,res){

    if(req.url == "/"){

        fs.unlink('newdemo.txt',function(error){
            if(error){
                res.writeHead(200,{'content-type':'Ismail/Liza'});
                res.write("File delete success");
                res.end();
            }
            else{
                res.writeHead(200,{'content-type':'Ismail/Liza'});
                res.write("File delete fail");
                res.end();
            }

        })
       
    }

});
server.listen(5000);
console.log("server run success");
*/

// ----------------------------------------21 fs File Delete Sync---------------------------------------------------

// var fs = require('fs');
// var http = require('http');

// var server = http.createServer(function(req,res){

//     if(req.url == "/"){

//         let error = fs.unlinkSync('NewDemoSync.txt')

//         if(error){

//                 res.writeHead(200,{'content-type':'Ismail/Liza'});
//                 res.write("File delete success");
//                 res.end();

//         }
//         else{
//                 res.writeHead(200,{'content-type':'Ismail/Liza'});
//                 res.write("File delete fail");
//                 res.end();
//         }
       
//     }

// });
// server.listen(4040);
// console.log("server run success");


// --------------------------------------22 fs File Exists Sync----------------------------------

// var fs = require('fs');
// var http = require('http');

// var server = http.createServer(function(req,res){

//     if(req.url == "/"){

//        let result = fs.existsSync('demo.txt');

//        if(result){
//             res.end("true");
//        }
//        else{
//             res.end("Fulse");
//        }

//     }

// });
// server.listen(5000);
// console.log("server run success");


// // --------------------------23 fs File Exists Async----------------------------------------------
var fs = require('fs');
var http = require('http');

var server = http.createServer(function(req,res){

    if(req.url == "/"){

        fs.exists('demo.txt',function(result){

            if(result){
                res.end("file ache");
            }
            else{

                res.end("file nai");
            }

        });
    
    }

});
server.listen(5000);
console.log("server run success");

// // ------------------------------------------------------------------------
// // ------------------------------------------------------------------------
// // ------------------------------------------------------------------------
// // ------------------------------------------------------------------------
// // ------------------------------------------------------------------------
