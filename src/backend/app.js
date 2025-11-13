import express from "express";
import cors from "cors";
import { OurDate } from "./domain/OurDate.js";
import { InMemoryTransport } from "./infrastructure/InMemoryTransport.js";
import { BirthdayService } from "./services/BirthdayService.js";
import { EmployeesRepository } from "./infrastructure/EmployeesRepository.js";
import { GreetingDelivery } from "./infrastructure/GreetingDelivery.js";

const SMTP_PORT = 25;
const SMTP_URL = "localhost";
const FILENAME = "employee_data.txt";

let transport = new InMemoryTransport();
let employeesRepository = new EmployeesRepository("employee_data.txt");
let greetingDelivery = new GreetingDelivery(SMTP_URL, SMTP_PORT, transport);
let birthdayService = new BirthdayService(
  employeesRepository,
  greetingDelivery
);

const app = express();
app.use(cors());
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hola, desde app de envio de saludos de cumpleaños!");
});

app.get("/greetings", (req, res) => {
  birthdayService.sendGreetings(new OurDate("2008/10/08"));

  let quantityOfSentMessages = transport.messagesSent.length;
  res.send("Mensajes de felicitacion enviados: " + quantityOfSentMessages);
});

app.listen(port, () => {
  console.log(`Servidor iniciado en puerto ${port}`);
});
