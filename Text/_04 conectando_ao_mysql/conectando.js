/*
//chama o modulo Sequelize para poder se conectar ao banco de dados
const Sequelize = require('sequelize')
const sequelize = new Sequelize('sistemadecadastro','root','',{
    host:"localhost",
    dialect:'mysql'
} )
//Criando tabelas apartir do node.js
const Postagem = sequelize.define('postagens', {
    titulo:{
        type: Sequelize.STRING
        
    },
    conteudo:{
    type: Sequelize.TEXT
    }
})
    */
    /*
    //Inserir dados na tabela
    Postagem.create({
        titulo:"ANGOLA É UM PAÍS RICO E BELO",
        conteudo:"De certeza que Angola tem tudo que precisa"
    })
    */
    /*
        const Usuario = sequelize.define('usuarios',{
        nome_usuario:{
            type: Sequelize.STRING
        },
        sobrenome:{
            type: Sequelize.STRING
        },
        idade:{
            type: Sequelize.INTEGER
        },
        email: {
            type: Sequelize.STRING
        }
    })
    */
    /*
    Usuario.create({
        nome_usuario:"Mauro Zage Diogo",
        sobrenome:"Háurio",
        idade: 20,
        email:"maurozage98@gmail.com"
    })
    */

//Usuario.sync({Force: true})

//Serve para verificar se o BANCO DE DADOS está ou não conectado
    /*
    sequelize.authenticate().then(function(){
        console.log("Conectado com sucesso")
    }).catch(function(erro){
        console.log("Falha ao se conectar "+erro)
    })
    */
