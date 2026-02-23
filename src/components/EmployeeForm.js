import { useState, useEffect } from 'react';
import InputField from './common/InputFileds';
import Button from './common/Button';

function EmployeeForm({ addEmployee, updateEmployee, editEmployee }) {

	const [formData, setFormData] = useState({
		id: '',
		name: '',
		email: '',
		department: ''
	});

	const [errors, setErrors] = useState({});

	useEffect(() => {
		if (editEmployee) {
			setFormData(editEmployee);
		}
	}, [editEmployee]);

	const handleChange = (e) => {
		// const { name, value } = e.target;
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
		setErrors({
			...errors,
			[e.target.name]: ""
		});
	};

	const validate = () => {
		let tempErrors = {};
		if (!formData.name.trim()) tempErrors.name = "Name is required";
		if (!formData.email.trim()) tempErrors.email = "Email is required";
		if (!formData.department.trim()) tempErrors.department = "Department is required";
		setErrors(tempErrors);
		return Object.keys(tempErrors).length === 0;
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		if (!validate()) return;

		if (editEmployee) {
			updateEmployee(formData);
		} else {
			addEmployee({ ...formData, id: Date.now() });
		}

		setFormData({ id: '', name: '', email: '', department: '' });
	};

	return (
		<form onSubmit={handleSubmit}>
			<InputField
				label="Name"
				type="text"
				name="name"
				value={formData.name}
				onChange={handleChange}
				error={errors.name}
			/>

			{/* <input type="text" placeholder='name' name="name" label="Name" required value={formData.name}
				onChange={handleChange} /> */}

			<InputField
				label="Email"
				type="email"
				name="email"
				value={formData.email}
				onChange={handleChange}
				error={errors.email}
			/>

			<InputField
				label="Department"
				type="text"
				name="department"
				value={formData.department}
				onChange={handleChange}
				error={errors.department}
			/>

			<Button
				type="submit"
				text={editEmployee ? "Update Employee" : "Add Employee"}
			/>
		</form>
	);
}

export default EmployeeForm;
