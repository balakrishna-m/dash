import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getEmployees } from "../services/employeeService";
import type { Employee } from "../types/employee";

export default function Employees() {
  const [search, setSearch] = useState("");

  const {
    data: employees = [],
    isLoading,
    error,
  } = useQuery<Employee[]>({
    queryKey: ["employees"],
    queryFn: getEmployees,
    staleTime: 1000 * 60 * 5,
  });

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      `${employee.firstName} ${employee.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [employees, search]);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error loading employees</h2>;
  }

  return (
    <div>
      <h1 className="text-2xl mb-4">
        Employees
      </h1>

      <input
        className="border p-2 mb-4 w-full"
        placeholder="Search employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredEmployees.map((employee) => (
        <div
          key={employee.id}
          className="border p-4 mb-2 rounded"
        >
          <h3>
            {employee.firstName} {employee.lastName}
          </h3>

          <p>{employee.email}</p>
        </div>
      ))}
    </div>
  );
}