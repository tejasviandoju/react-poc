import { useState, useEffect } from "react";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";

function EmployeeDirectory() {
	// Load from localStorage only once
	const [employees, setEmployees] = useState(() => {
		const stored = localStorage.getItem("employees");
		return stored ? JSON.parse(stored) : [];
	});

	const [searchTerm, setSearchTerm] = useState("");
	const [editingEmployee, setEditingEmployee] = useState(null);

	// Save whenever employees change
	useEffect(() => {
		localStorage.setItem("employees", JSON.stringify(employees));
	}, [employees]);

	const addEmployee = (employee) => {
		const newEmployee = { ...employee, id: Date.now() };
		setEmployees((prev) => [...prev, newEmployee]);
	};

	const updateEmployee = (updatedEmployee) => {
		setEmployees((prev) =>
			prev.map((emp) =>
				emp.id === updatedEmployee.id ? updatedEmployee : emp
			)
		);
		setEditingEmployee(null);
	};

	const deleteEmployee = (id) => {
		setEmployees((prev) => prev.filter((emp) => emp.id !== id));
	};

	const filteredEmployees = employees.filter((emp) =>
		emp.name.toLowerCase().includes(searchTerm.toLowerCase())
	);

	return (
		<div className="container">
			<h2>Employee Directory</h2>

			<input
				className="search-input"
				type="text"
				placeholder="Search employee..."
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
			/>
				<EmployeeForm
				addEmployee={addEmployee}
				updateEmployee={updateEmployee}
				editEmployee={editingEmployee}
			/>

			<EmployeeList
				employees={filteredEmployees}
				onEdit={setEditingEmployee}
				onDelete={deleteEmployee}
			/>
		</div>
	);
}

export default EmployeeDirectory;
