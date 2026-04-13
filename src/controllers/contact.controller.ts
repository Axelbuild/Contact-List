import { FastifyRequest, FastifyReply } from "fastify";

import { prisma } from "../database/index";
import { ContactModel } from "../models/contact.models";

interface IcontactResponse {
    id?: number;
    name: string;
    login: string;
}

export async function getContactController(request: FastifyRequest, reply: FastifyReply) {
    return await prisma.contacts.findMany();
    
}

export async function createContactController(request: FastifyRequest, reply: FastifyReply) {
    const { name, login}: any = request.body;

    try {
        const contact = new ContactModel(name, login);

        await prisma.contacts.create({
            data: {
                name: contact.name,
                login: contact.login
            }
        });

        const response: IcontactResponse = {
            name: contact.name,
            login: contact.login
        };

        return reply.status(201).send(response);
    }   catch (error) {
        console.error(error);

        return { error: "Error to try save" };
    }
}

export async function updateContactController(request: FastifyRequest, reply: FastifyReply) {
    const { id }: any = request.params
    const { name, login }: any = request.body;

    try {
        const contact = new ContactModel(name, login);

        await prisma.contacts.update({
            where: {
                id: Number(id) 
            },
            data: {
                name: contact.name,
                login: contact.login
            }
        });

        const response: IcontactResponse = {
            id: Number(id),
            name: contact.name,
            login: contact.login
        };

        return reply.status(200).send(response);
    } catch (error) {
        console.error(error);
        return reply.status(500).send({ error: "Error to update" });
    }
}

export async function deleteContactController(request: FastifyRequest, reply: FastifyReply) {
    const { id }: any = request.params

    await prisma.contacts.delete({
        where: {
            id: Number(id) 
        }
    });

    return reply.status(204).send(); 
}