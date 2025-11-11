import { Employee } from "./Employee";

export class BirthdayService {
  constructor(employeesRepository, greetingDelivery) {
    this.employeesRepository = employeesRepository;
    this.greetingDelivery = greetingDelivery;
  }

  sendGreetings(ourDate) {
    const employees = this.employeesRepository.getEmployeesByBirthdate(ourDate);
    employees.forEach((employee) => {
      this.greetingDelivery.sendGreetingToEmployee(employee);
    });
  }
}
