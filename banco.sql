CREATE TABLE equipe (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    numero_ftc INTEGER UNIQUE
);

CREATE TYPE cargo_usuario AS ENUM (
    'mentor',
    'lider',
    'membro'
);

CREATE TYPE setor AS ENUM (
    'programacao',
    'mecanica',
    'eletrica',
    'marketing',
    'gestao'
);

CREATE TABLE usuario (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    cargo cargo_usuario NOT NULL,
    setor setor NOT NULL,
    equipe_id INTEGER REFERENCES equipe(id)
);

CREATE TYPE status_tarefa AS ENUM (
    'a_fazer',
    'em_andamento',
    'concluida'
);

CREATE TYPE prioridade_tarefa AS ENUM (
    'baixa',
    'media',
    'alta'
);

CREATE TABLE tarefa (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    status status_tarefa DEFAULT 'a_fazer',
    prioridade prioridade_tarefa DEFAULT 'media',
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_conclusao TIMESTAMP,
    equipe_id INTEGER REFERENCES equipe(id)
);

CREATE TABLE tarefa_usuario (
    tarefa_id INTEGER REFERENCES tarefa(id) ON DELETE CASCADE,
    usuario_id INTEGER REFERENCES usuario(id) ON DELETE CASCADE,
    PRIMARY KEY (tarefa_id, usuario_id)
);

INSERT INTO equipe (nome, descricao, numero_ftc) VALUES ('unimate', 'equipe top', '24557')