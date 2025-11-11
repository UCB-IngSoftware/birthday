import { Employee } from "./Employee";

export class BirthdayService {
  constructor(employeesRepository) {
    this.employeesRepository = employeesRepository;
  }

  sendGreetings(ourDate, smtpUrl, smtpPort, transport) {
    const employees = this.employeesRepository.getEmployeesByBirthdate(ourDate);
    employees.forEach((employee) => {
      this.sendGreetingToEmployee(employee, smtpUrl, smtpPort, transport);
    });
  }

  sendGreetingToEmployee(employee, smtpUrl, smtpPort, transport) {
    const message = {
      host: smtpUrl,
      port: smtpPort,
      from: "sender@here.com",
      to: [employee.getEmail()],
      subject: "Happy Birthday!",
      text: `Happy Birthday, dear ${employee.getFirstName()}!`,
    };
    console.log("Aqui: " + transport);
    transport.sendMail(message);
  }
}
