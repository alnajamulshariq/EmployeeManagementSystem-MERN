import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Save } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';

const employeeSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  phone: z.string().min(1, 'Phone is required'),
  gender: z.string().optional(),
  dateOfBirth: z.string().optional(),
  address: z.string().optional(),
  department: z.string().min(1, 'Department is required'),
  designation: z.string().min(1, 'Designation is required'),
  salary: z.preprocess(
    (value) => (value === '' || value === null ? undefined : Number(value)),
    z
      .number({
        required_error: 'Salary is required',
        invalid_type_error: 'Salary must be a number',
      })
      .min(0, 'Salary cannot be negative'),
  ),
  joiningDate: z.string().min(1, 'Joining date is required'),
  status: z.enum(['active', 'inactive'], { required_error: 'Status is required' }),
});

const emptyValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  gender: '',
  dateOfBirth: '',
  address: '',
  department: '',
  designation: '',
  salary: '',
  joiningDate: '',
  status: 'active',
};

const toDateInput = (value) => {
  if (!value) {
    return '';
  }

  return new Date(value).toISOString().split('T')[0];
};

const EmployeeForm = ({ defaultValues, isSubmitting, onSubmit, title }) => {
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm({
    resolver: zodResolver(employeeSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        ...emptyValues,
        ...defaultValues,
        dateOfBirth: toDateInput(defaultValues.dateOfBirth),
        joiningDate: toDateInput(defaultValues.joiningDate),
      });
      return;
    }

    reset(emptyValues);
  }, [defaultValues, reset]);

  const submitForm = (values) => {
    onSubmit({
      ...values,
      dateOfBirth: values.dateOfBirth || '',
      salary: Number(values.salary),
    });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">Employee</p>
          <h2 className="text-2xl font-bold text-slate-950">{title}</h2>
        </div>
        <Link to="/employees" className="btn-secondary w-full sm:w-auto">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit(submitForm)} className="rounded-md border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="form-label" htmlFor="firstName">
              First Name
            </label>
            <input id="firstName" className="form-input" {...register('firstName')} />
            {errors.firstName && <p className="form-error">{errors.firstName.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="lastName">
              Last Name
            </label>
            <input id="lastName" className="form-input" {...register('lastName')} />
            {errors.lastName && <p className="form-error">{errors.lastName.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input id="email" type="email" className="form-input" {...register('email')} />
            {errors.email && <p className="form-error">{errors.email.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="phone">
              Phone
            </label>
            <input id="phone" className="form-input" {...register('phone')} />
            {errors.phone && <p className="form-error">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="gender">
              Gender
            </label>
            <select id="gender" className="form-input" {...register('gender')}>
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="dateOfBirth">
              Date of Birth
            </label>
            <input id="dateOfBirth" type="date" className="form-input" {...register('dateOfBirth')} />
          </div>

          <div>
            <label className="form-label" htmlFor="department">
              Department
            </label>
            <input id="department" className="form-input" {...register('department')} />
            {errors.department && <p className="form-error">{errors.department.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="designation">
              Designation
            </label>
            <input id="designation" className="form-input" {...register('designation')} />
            {errors.designation && <p className="form-error">{errors.designation.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="salary">
              Salary
            </label>
            <input id="salary" type="number" min="0" step="0.01" className="form-input" {...register('salary')} />
            {errors.salary && <p className="form-error">{errors.salary.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="joiningDate">
              Joining Date
            </label>
            <input id="joiningDate" type="date" className="form-input" {...register('joiningDate')} />
            {errors.joiningDate && <p className="form-error">{errors.joiningDate.message}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="status">
              Status
            </label>
            <select id="status" className="form-input" {...register('status')}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            {errors.status && <p className="form-error">{errors.status.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="form-label" htmlFor="address">
              Address
            </label>
            <textarea id="address" rows="3" className="form-input resize-none" {...register('address')} />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link to="/employees" className="btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            <Save className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? 'Saving...' : 'Save Employee'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
