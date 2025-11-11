import { Employee } from "./Employee";
import { GreetingDelivery } from "./GreetingDelivery";

export class BirthdayService {
  constructor(employeesRepository) {
    this.employeesRepository = employeesRepository;
    this.greetingDelivery = new GreetingDelivery();
  }

  sendGreetings(ourDate, smtpUrl, smtpPort, transport) {
    const employees = this.employeesRepository.getEmployeesByBirthdate(ourDate);
    employees.forEach((employee) => {
      this.greetingDelivery.sendGreetingToEmployee(
        employee,
        smtpUrl,
        smtpPort,
        transport
      );
    });
  }
}
