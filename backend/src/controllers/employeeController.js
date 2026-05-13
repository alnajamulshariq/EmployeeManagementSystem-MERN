import Employee from '../models/Employee.js';

const requiredFields = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'department',
  'designation',
  'salary',
  'joiningDate',
  'status',
];

const validateEmployeePayload = (payload) => {
  const errors = {};

  requiredFields.forEach((field) => {
    if (payload[field] === undefined || payload[field] === null || payload[field] === '') {
      errors[field] = `${field} is required`;
    }
  });

  if (payload.email && !/^\S+@\S+\.\S+$/.test(payload.email)) {
    errors.email = 'Please enter a valid email';
  }

  if (payload.salary !== undefined && Number.isNaN(Number(payload.salary))) {
    errors.salary = 'Salary must be a number';
  }

  if (payload.status && !['active', 'inactive'].includes(payload.status)) {
    errors.status = 'Status must be active or inactive';
  }

  return errors;
};

const normalizeEmployeePayload = (payload) => ({
  ...payload,
  email: payload.email?.toLowerCase(),
  salary: Number(payload.salary),
  dateOfBirth: payload.dateOfBirth || null,
});

const getEmployees = async (req, res, next) => {
  try {
    const { search = '', department = '', status = '' } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (department) {
      query.department = department;
    }

    if (status) {
      query.status = status;
    }

    const employees = await Employee.find(query).sort({ createdAt: -1 });
    res.json({ count: employees.length, employees });
  } catch (error) {
    next(error);
  }
};

const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      res.status(404);
      throw new Error('Employee not found');
    }

    res.json({ employee });
  } catch (error) {
    next(error);
  }
};

const createEmployee = async (req, res, next) => {
  try {
    const errors = validateEmployeePayload(req.body);

    if (Object.keys(errors).length > 0) {
      res.status(400);
      throw Object.assign(new Error('Validation failed'), { errors });
    }

    const employee = await Employee.create(normalizeEmployeePayload(req.body));
    res.status(201).json({ message: 'Employee created successfully', employee });
  } catch (error) {
    next(error);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const errors = validateEmployeePayload(req.body);

    if (Object.keys(errors).length > 0) {
      res.status(400);
      throw Object.assign(new Error('Validation failed'), { errors });
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      normalizeEmployeePayload(req.body),
      {
        new: true,
        runValidators: true,
      },
    );

    if (!employee) {
      res.status(404);
      throw new Error('Employee not found');
    }

    res.json({ message: 'Employee updated successfully', employee });
  } catch (error) {
    next(error);
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      res.status(404);
      throw new Error('Employee not found');
    }

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee,
};
