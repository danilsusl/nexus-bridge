import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import axios from "axios";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.contacts.create.path, async (req, res) => {
    try {
      const input = api.contacts.create.input.parse(req.body);
      const request = await storage.createContactRequest(input);
      
      // Send to Telegram
      const botToken = "8629783836:AAGmZx84pfeEIOUlX2dw3YofECKkPve3JhM";
      const chatId = "-5170643179";
      const message = `🚀 *New Consultation Request*\n\n*Name:* ${request.name}\n*Email:* ${request.email}\n*Message:* ${request.message}`;
      
      try {
        await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown"
        });
      } catch (tgErr) {
        console.error("Failed to send Telegram notification:", tgErr);
      }

      res.status(201).json(request);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
