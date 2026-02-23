import Card from './common/Card';
import Button from './common/Button';

function EmployeeList({ employees, onEdit, onDelete }) {

	if (employees.length === 0) {
		return <p>No employees found.</p>;
	}

	return (
		<div>
			{employees.map(emp => (
				<Card key={emp.id}>
					<h3>{emp.name}</h3>
					<p>{emp.email}</p>
					<p>{emp.department}</p>

					<Button
						text="Edit"
						onClick={() => onEdit(emp)}
					/>

					<Button
						text="Delete"
						onClick={() => onDelete(emp.id)}
					/>
				</Card>
			))}
		</div>
	);
}

export default EmployeeList;
