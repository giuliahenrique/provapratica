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


servidor.listen({
    port: 3000
})