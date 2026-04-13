import { FastifyInstance } from "fastify";

import { createContactController, getContactController, updateContactController, deleteContactController } from "../controllers/contact.controller";

export async function contactRoutes(app: FastifyInstance) {
    app.get("/contact", getContactController);
    app.post("/contact", createContactController);
    app.put("/contact/:id", updateContactController);
    app.delete("/contact/:id", deleteContactController);
}