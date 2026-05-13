import { Plus, Search, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.js';
import EmployeeTable from '../components/EmployeeTable.jsx';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    department: '',
    status: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value.trim() !== ''),
      );
      const { data } = await axiosInstance.get('/employees', { params });
      setEmployees(data.employees);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load employees');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const handleReset = () => {
    setFilters({ search: '', department: '', status: '' });
  };

  const handleDelete = async (employee) => {
    const confirmed = window.confirm(
      `Delete ${employee.firstName} ${employee.lastName}? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await axiosInstance.delete(`/employees/${employee._id}`);
      toast.success('Employee deleted successfully');
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to delete employee');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">Employees</p>
          <h2 className="text-2xl font-bold text-slate-950">Manage Employees</h2>
        </div>
        <Link to="/employees/add" className="btn-primary w-full sm:w-auto">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Employee
        </Link>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-[1fr_220px_180px_auto]">
          <div>
            <label className="form-label" htmlFor="search">
              Search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                id="search"
                name="search"
                value={filters.search}
                onChange={handleChange}
                className="form-input pl-9"
                placeholder="Name or email"
              />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="department">
              Department
            </label>
            <input
              id="department"
              name="department"
              value={filters.department}
              onChange={handleChange}
              className="form-input"
              placeholder="Department"
            />
          </div>

          <div>
            <label className="form-label" htmlFor="status">
              Status
            </label>
            <select id="status" name="status" value={filters.status} onChange={handleChange} className="form-input">
              <option value="">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex items-end">
            <button type="button" onClick={handleReset} className="btn-secondary w-full" disabled={loading}>
              <X className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {error && <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <EmployeeTable employees={employees} loading={loading} onDelete={handleDelete} />
    </div>
  );
};

export default Employees;
