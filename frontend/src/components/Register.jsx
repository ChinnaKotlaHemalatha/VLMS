import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';

const schema = yup.object().shape({
  name: yup.string().required('Name required'),
  email: yup.string().email('Invalid email').required('Email required'),
  password: yup.string().min(6, 'Minimum 6 characters').required('Password required'),
  role: yup.string().oneOf(['student', 'instructor']).required('Role required'),
});

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    try {
      await api.post('/users/register', data);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h2 className="text-2xl mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mb-4">
          <label className="block mb-1">Name</label>
          <input
            type="text"
            {...register('name')}
            className="w-full border px-3 py-2 rounded"
          />
          <p className="text-red-600 text-sm">{errors.name?.message}</p>
        </div>
        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            {...register('email')}
            className="w-full border px-3 py-2 rounded"
          />
          <p className="text-red-600 text-sm">{errors.email?.message}</p>
        </div>
        <div className="mb-4">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            {...register('password')}
            className="w-full border px-3 py-2 rounded"
          />
          <p className="text-red-600 text-sm">{errors.password?.message}</p>
        </div>
        <div className="mb-4">
          <label className="block mb-1">Role</label>
          <select {...register('role')} className="w-full border px-3 py-2 rounded">
            <option value="">Select role</option>
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
          <p className="text-red-600 text-sm">{errors.role?.message}</p>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {isSubmitting ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p className="mt-4">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;