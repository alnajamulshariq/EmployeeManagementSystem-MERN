import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.js';
import EmployeeForm from '../components/EmployeeForm.jsx';

const AddEmployee = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    setIsSubmitting(true);

    try {
      const { data } = await axiosInstance.post('/employees', values);
      toast.success('Employee created successfully');
      navigate(`/employees/${data.employee._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create employee');
    } finally {
      setIsSubmitting(false);
    }
  };

  return <EmployeeForm title="Add Employee" isSubmitting={isSubmitting} onSubmit={handleSubmit} />;
};

export default AddEmployee;
