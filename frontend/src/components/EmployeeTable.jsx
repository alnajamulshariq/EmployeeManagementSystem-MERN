import { Edit, Eye, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const formatDate = (value) => {
  if (!value) {
    return '-';
  }

  return new Date(value).toLocaleDateString();
};

const EmployeeTable = ({ employees, loading, onDelete }) => {
  if (loading) {
    return (
      <div className="rounded-md border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 shadow-sm">
        Loading employees...
      </div>
    );
  }

  if (!employees.length) {
    return (
      <div className="rounded-md border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-base font-semibold text-slate-950">No employees found</p>
        <p className="mt-1 text-sm text-slate-500">Add an employee or adjust your search filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Email</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Department</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Designation</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Joining Date</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Status</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {employees.map((employee) => (
              <tr key={employee._id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-3">
                  <p className="text-sm font-semibold text-slate-950">
                    {employee.firstName} {employee.lastName}
                  </p>
                  <p className="text-xs text-slate-500">{employee.phone}</p>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{employee.email}</td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{employee.department}</td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{employee.designation}</td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{formatDate(employee.joiningDate)}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold capitalize ${
                      employee.status === 'active'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {employee.status}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/employees/${employee._id}`}
                      className="rounded-md border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                      aria-label="View employee"
                      title="View"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/employees/${employee._id}/edit`}
                      className="rounded-md border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                      aria-label="Edit employee"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(employee)}
                      className="rounded-md border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                      aria-label="Delete employee"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;
