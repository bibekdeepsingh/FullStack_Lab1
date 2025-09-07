import { employees } from "../data/employees";
import { Department } from "./Department";

export const EmployeeList = () => (
  <section>
    {Object.entries(employees).map(([dept, names]) => (
      <Department key={dept} department={dept} employees={names} />
    ))}
  </section>
);
