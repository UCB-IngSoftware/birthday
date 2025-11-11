export class GreetingDelivery {
  constructor(smtpUrl, smtpPort, transport) {
    this.smtpUrl = smtpUrl;
    this.smtpPort = smtpPort;
    this.transport = transport;
  }
  sendGreetingToEmployee(employee) {
    const message = {
      host: this.smtpUrl,
      port: this.smtpPort,
      from: "sender@here.com",
      to: [employee.getEmail()],
      subject: "Happy Birthday!",
      text: `Happy Birthday, dear ${employee.getFirstName()}!`,
    };
    console.log("Aqui: " + this.transport);
    this.transport.sendMail(message);
  }
}
