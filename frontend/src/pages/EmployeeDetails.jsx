import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.js';

const formatDate = (value) => {
  if (!value) {
    return '-';
  }

  return new Date(value).toLocaleDateString();
};

const formatSalary = (value) => {
  if (value === undefined || value === null) {
    return '-';
  }

  return Number(value).toLocaleString(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
};

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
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

  const handleDelete = async () => {
    const confirmed = window.confirm('Delete this employee? This action cannot be undone.');

    if (!confirmed) {
      return;
    }

    try {
      await axiosInstance.delete(`/employees/${id}`);
      toast.success('Employee deleted successfully');
      navigate('/employees');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to delete employee');
    }
  };

  if (loading) {
    return <div className="rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">Loading employee...</div>;
  }

  if (error) {
    return <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>;
  }

  if (!employee) {
    return <div className="rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">Employee not found.</div>;
  }

  const fields = [
    ['Email', employee.email],
    ['Phone', employee.phone],
    ['Gender', employee.gender || '-'],
    ['Date of Birth', formatDate(employee.dateOfBirth)],
    ['Department', employee.department],
    ['Designation', employee.designation],
    ['Salary', formatSalary(employee.salary)],
    ['Joining Date', formatDate(employee.joiningDate)],
    ['Status', employee.status],
    ['Created At', formatDate(employee.createdAt)],
    ['Updated At', formatDate(employee.updatedAt)],
    ['Address', employee.address || '-'],
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">Employee Details</p>
          <h2 className="text-2xl font-bold text-slate-950">
            {employee.firstName} {employee.lastName}
          </h2>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/employees" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Link>
          <Link to={`/employees/${id}/edit`} className="btn-primary">
            <Edit className="h-4 w-4" aria-hidden="true" />
            Edit
          </Link>
          <button type="button" onClick={handleDelete} className="btn-danger">
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(([label, value]) => (
            <div key={label} className={label === 'Address' ? 'sm:col-span-2' : ''}>
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <p className={`mt-1 text-sm text-slate-950 ${label === 'Status' ? 'capitalize' : ''}`}>{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EmployeeDetails;
