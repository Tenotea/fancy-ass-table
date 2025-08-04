export type ListEmployeesDao = {
  employees: Array<{
    id: string;
    firstName: string;
    lastName: string;
    emailAddress: string;
    phoneNumber: string;
    jobTitle: string;
    jobType: string;
    yearsOfExperience: number;
    teamNumber: number;
    dateOfBirth: string;
    homeAddress: string;
    joinedAt: string;
  }>;
};
