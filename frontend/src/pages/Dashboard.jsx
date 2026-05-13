import { BriefcaseBusiness, CheckCircle2, Clock3, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.js';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const { data } = await axiosInstance.get('/employees');
        setEmployees(data.employees);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const stats = useMemo(() => {
    const departments = new Set(employees.map((employee) => employee.department).filter(Boolean));

    return [
      {
        label: 'Total Employees',
        value: employees.length,
        icon: Users,
        tone: 'bg-cyan-50 text-cyan-700',
      },
      {
        label: 'Active Employees',
        value: employees.filter((employee) => employee.status === 'active').length,
        icon: CheckCircle2,
        tone: 'bg-emerald-50 text-emerald-700',
      },
      {
        label: 'Inactive Employees',
        value: employees.filter((employee) => employee.status === 'inactive').length,
        icon: Clock3,
        tone: 'bg-amber-50 text-amber-700',
      },
      {
        label: 'Departments',
        value: departments.size,
        icon: BriefcaseBusiness,
        tone: 'bg-rose-50 text-rose-700',
      },
    ];
  }, [employees]);

  const recentEmployees = employees.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">Dashboard</p>
          <h2 className="text-2xl font-bold text-slate-950">Employee Overview</h2>
        </div>
        <Link to="/employees/add" className="btn-primary w-full sm:w-auto">
          Add Employee
        </Link>
      </div>

      {error && <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ icon: Icon, label, tone, value }) => (
          <div key={label} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-950">{loading ? '-' : value}</p>
              </div>
              <div className={`rounded-md p-3 ${tone}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="rounded-md border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-950">Recent Employees</h3>
            <p className="text-sm text-slate-500">Latest records added to the system.</p>
          </div>
          <Link to="/employees" className="text-sm font-semibold text-brand-700 hover:text-brand-600">
            View all
          </Link>
        </div>

        {loading ? (
          <div className="p-5 text-sm text-slate-500">Loading recent employees...</div>
        ) : recentEmployees.length ? (
          <div className="divide-y divide-slate-100">
            {recentEmployees.map((employee) => (
              <Link
                key={employee._id}
                to={`/employees/${employee._id}`}
                className="flex flex-col gap-2 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-950">
                    {employee.firstName} {employee.lastName}
                  </p>
                  <p className="text-sm text-slate-500">{employee.email}</p>
                </div>
                <div className="text-sm text-slate-600">
                  {employee.department} | {employee.designation}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-5 text-sm text-slate-500">No employees added yet.</div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
