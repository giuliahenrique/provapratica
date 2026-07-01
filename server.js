import Fastify from 'fastify'
import { Pool } from 'pg'
import cors from '@fastify/cors'

const sql = new Pool({
    user: "postgres",
    password: "senai",
    host: "localhost",
    port: 5432,
    database: "SISTEMA_FTC"
})

const servidor = Fastify()

servidor.register(cors, {
    origin: '*',
    methods: ['GET', 'PUT', 'POST','DELETE']
})


servidor.get('/equipe', async () => {
    const resultado = await sql.query('SELECT * FROM equipe')
    return resultado.rows
})

servidor.post('/equipe', async (request, reply) => {
    const body = request.body

    if (!body || !body.nome || !body.descricao || !body.numero_ftc) {
        return reply.status(400).send({
            message: 'Nome, descrição e número FTC são obrigatórios!'
        })
    }

    await sql.query(
        `INSERT INTO equipe
        (nome, descricao, numero_ftc)
        VALUES ($1, $2, $3)`,
        [body.nome, body.descricao, body.numero_ftc]
    )

    reply.status(201).send({
        message: 'Equipe cadastrada!'
    })
})

servidor.put('/equipe/:id', async (request, reply) => {
    const body = request.body;
    const id = request.params.id;

    if (!body || !body.nome || !body.descricao || !body.numero_ftc) {
        return reply.status(400).send(
            {error: "nome, descricao, numero_ftc são obrigatórios!"}
        )
    } else if (!id) {
        return reply.status(400).send({
            error: "Faltou o id!"
        })
    }

    const existe = await sql.query('select * from equipe where id = $1', [id])

    if (existe.rows.length === 0) {
        reply.status(400).send({
            error: `Equipe com o id: ${id} não existe`
        })
    }

    const resultado = await sql.query('UPDATE equipe SET nome = $1, descricao = $2, numero_ftc = $4 WHERE id = $3', [body.nome, body.descricao, id, body.numero_ftc])     
    reply.send({message: "Equipe alterada!"})
})

servidor.delete('/equipe/:id', async (request, reply) => {
    const id = request.params.id
    const resultado = await sql.query('DELETE FROM equipe where id = $1', [id])      
    reply.status(204)
})


servidor.get('/tarefa', async () => {
    const resultado = await sql.query('SELECT * FROM tarefa')
    return resultado.rows
})

servidor.post('/tarefa', async (request, reply) => {
    const body = request.body

    if (!body || !body.titulo || !body.descricao || !body.data_conclusao || !body.equipe_id) {
        return reply.status(400).send({
            message: 'título, descrição, data_conclusão e equipe_id são obrigatórios!'
        })
    }

    await sql.query(
        `INSERT INTO tarefa
        (título, descrição, data_conclusão, equipe_id, status_tarefa, prioridade, data_criacao)
        VALUES ($1, $2, $3)`,
        [body.titulo, body.descricao, body.data_conclusao, body.equipe_id, body.status_tarefa, body.prioridade, body.data_criacao]
)

    reply.status(201).send({
        message: 'Tarefa Criada!'
    })
})

servidor.put('/tarefa/:id', async (request, reply) => {
    const body = request.body;
    const id = request.params.id;

    if (!body || !body.titulo || !body.descricao || !body.data_conclusao || !body.equipe_id) {
        return reply.status(400).send(
            {error: "título, descrição, data_conclusão e equipe_id são obrigatórios!"}
        )
    } else if (!id) {
        return reply.status(400).send({
            error: "Faltou o id!"
        })
    }

    const existe = await sql.query('select * from tarefa where id = $1', [id])

    if (existe.rows.length === 0) {
        reply.status(400).send({
            error: `tarefa com o id: ${id} não existe`
        })
    }

    const resultado = await sql.query('UPDATE tarefa SET nome = $1, descricao = $2, data_conclusao = $4 WHERE id = $3', 'equipe_id = $5', 'status_tarefa = $6', 'propiedade = $7', 'data_criacao = $8' , [body.nome, body.descricao, id, body.data_conclusao, body.equipe_id, body.status_tarefa, body.prioridade, body.data_criacao])     
    reply.send({message: "Tarefa alterada!"})
})

servidor.delete('/tarefa/:id', async (request, reply) => {
    const id = request.params.id
    const resultado = await sql.query('DELETE FROM tarefa where id = $1', [id])      
    reply.status(204)
})





servidor.get('/usuario', async () => {
    const resultado = await sql.query('SELECT * FROM usuario')
    return resultado.rows
})

servidor.post('/usuario', async (request, reply) => {
    const body = request.body

    if (
        !body ||
        !body.nome ||
        !body.email ||
        !body.senha ||
        !body.cargo ||
        !body.equipe_id
    ) {
        return reply.status(400).send({
            message: 'Todos os campos são obrigatórios!'
        })
    }

    await sql.query(
        `INSERT INTO usuario
        (nome, email, senha, cargo, equipe_id)
        VALUES ($1, $2, $3, $4, $5)`,
        [
            body.nome,
            body.email,
            body.senha,
            body.cargo,
            body.equipe_id
        ]
    )

    reply.status(201).send({
        message: 'Usuário cadastrado!'
    })
})

servidor.put('/usuario/:id', async (request, reply) => {
    const body = request.body
    const id = request.params.id

    if (!body || !body.nome || !body.email || !body.senha) {
        return reply.status(400).send({
            message: 'Nome, email e senha são obrigatórios!'
        })
    }

    const usuario = await sql.query(
        'SELECT * FROM usuario WHERE id = $1',
        [id]
    )

    if (usuario.rows.length === 0) {
        return reply.status(404).send({
            message: 'usuario não encontrada!'
        })
    }

    await sql.query(
        `UPDATE usuario
        SET nome = $1,
            email = $2,
            senha = $3
        WHERE id = $4`,
        [body.nome, body.email, body.senha, id]
    )

    reply.status(200).send({
        message: 'usuario alterado!'
    })
})

servidor.delete('/usuario/:id', async (request, reply) => {
    const id = request.params.id
    const resultado = await sql.query('DELETE FROM usuario where id = $1', [id])      
    reply.status(204)
})

servidor.listen({
    port: 3000
})