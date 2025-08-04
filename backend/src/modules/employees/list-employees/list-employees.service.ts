import { faker } from "@faker-js/faker";

export namespace ListEmployeesService {
  export function createMockEmployee() {
    return {
      id: faker.number.int({ min: 100, max: 999 }),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      emailAddress: faker.internet.email().toLowerCase(),
      phoneNumber: faker.phone.number({ style: "national" }),
      jobTitle: faker.person.jobTitle(),
      jobType: faker.person.jobType(),
      yearsOfExperience: faker.number.int({ max: 10 }),
      teamNumber: faker.number.int({ max: 10 }),
      dateOfBirth: faker.date.birthdate().toISOString(),
      homeAddress: faker.location.streetAddress(),
      joinedAt: new Date().toISOString(),
    };
  }

  export function getEmployeeRecords() {
    return faker.helpers.multiple(createMockEmployee, { count: 3 });
  }
}
