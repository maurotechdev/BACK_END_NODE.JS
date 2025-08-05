create database SistemaDeCadastro;
use SistemaDeCadastro;

create table usuario(
    id_usuario int  primary key not null,
    nome_usuario varchar(80) not null,
    email_usuario varchar(100) not null,
    idade_usuario int(3) not null
);