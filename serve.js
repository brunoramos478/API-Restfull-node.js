import express from "express"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const app = express()
app.use(express.json())


//endpoint get listar usuarios
app.get('/user', async (req, res) => {
    try {
        //http://localhost:3333/user
        const users = await prisma.user.findMany()
        res.status(200).json(users)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Não foi possível listar os usuários." })
    }
})

//endpoint post criar usuarios
app.post('/user', async (req, res) => {
    try {
        //http://localhost:3333/user
        const user = await prisma.user.create({
            data: {
                email: req.body.email,
                nome: req.body.nome
            }
        })
        res.status(201).json(user)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Não foi possível criar o usuário." })
    }
})

app.put('/user/:id', async (req, res) => {
    try {
        //http://localhost:3333/user
        const user = await prisma.user.update({
            where: {
                id: req.params.id
            },
            data: {
                email: req.body.email,
                nome: req.body.nome
            }
        })
        res.status(201).json(user)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Não foi possível atualizar o usuário." })
    }
})

app.delete('/user/:id', async (req, res) => {
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id
            }
        })

        res.status(200).send({Msg: "Usuário deletado com sucesso"})
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Não foi possível deletar o usuário." })}
})
        
//servidor rodando na porta 3333
app.listen(3333 ,() => {
    console.log("Servidor rodando na porta 3333")})

