import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.js';
import EmployeeForm from '../components/EmployeeForm.jsx';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const { data } = await axiosInstance.get(`/employees/${id}`);
        setEmployee(data.employee);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load employee');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (values) => {
    setIsSubmitting(true);

    try {
      await axiosInstance.put(`/employees/${id}`, values);
      toast.success('Employee updated successfully');
      navigate(`/employees/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to update employee');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">Loading employee...</div>;
  }

  if (error) {
    return <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>;
  }

  return (
    <EmployeeForm
      title="Edit Employee"
      defaultValues={employee}
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit}
    />
  );
};

export default EditEmployee;
