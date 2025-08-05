/*
const express = require("express")
const app = express();

//Quando se utiliza o express devemos criar uma rota ou caminho para aonde ela vai actuar
app.get("/", function(req,res){
    res.sendFile(__dirname+"/html/index.html")
})

app.get("/sobre",function(req,res){
    res.sendFile(__dirname+"/html/sobre.html")
})

app.get("/home",function(req,res){
    res.send("This is my home page")
})
//Esta rota ela tem parametro e recebe os dados directamente escrito na url
app.get("/ola/:nome/:cargo/:cor", function(req,res){
    res.send("<h1>Olá "+req.params.nome+"</h1>"
        +"<h2> O seu cargo é: "+req.params.cargo+"</h2>"
        +"<h3> A sua cor é: "+req.params.cor+"<h2>"
    )
})
//Esta rota não pode ser fechada porque indica a porta em que o servidor está rodando
app.listen(8081, function(){
    console.log("O servidor está rodando na URL http://localhost:8081")
});
*/