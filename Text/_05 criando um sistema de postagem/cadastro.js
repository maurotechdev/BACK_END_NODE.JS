const express = require("express")
const app = express();
const Sequelize= require('sequelize')
const sequelize= new Sequelize("mundos","root","",{
    host:"localhost",
    dialect:"mysql"
})
sequelize.authenticate().then(function(){
    console.log("Conectado com sucesso")
}
).catch(function(erro){
    console.log("Foi encontrado um erro: "+ erro)
})



Pessoa.create({
    nome_pessoa:"ANGOLA É UM PAÍS RICO E BELO",
    idade_pessoa:"De certeza que Angola tem tudo que precisa"
})




app.listen(8081, function(){
    console.log("O servidor está rodando na URL http://localhost:8081")
});
/*
const handlebars= require('express-handlebars')



//config
    //Template engine
        app.engine('handlebars', handlebars.engine({defaultLayout: 'main'}))
        app.set('view engine', 'handlebars')

//Conexão com o banco de dados Mysql
const sequelize = new Sequelize('sistemadecadastro','root','',{
    host:"localhost",
    dialect:"mysql"
})

//ROTAS 

app.get("/cadastro", function(req,res){
    res.send("ESTÁ NOS CONFORME")
})

//Esta rota não pode ser fechada porque indica a porta em que o servidor está rodando
app.listen(8081, function(){
    console.log("O servidor está rodando na URL http://localhost:8081")
});
*/