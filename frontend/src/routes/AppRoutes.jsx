import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import SplashScreen from '../components/SplashScreen';
import Login from '../components/Login';
import Register from '../components/Register';
import InstructorDashboard from '../components/InstructorDashboard';
import StudentDashboard from '../components/StudentDashboard';
import PrivateRoute from '../utils/PrivateRoute';

const AppRoutes = () => {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/instructor"
        element={
          <PrivateRoute roles={['instructor']}>
            <InstructorDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/student"
        element={
          <PrivateRoute roles={['student']}>
            <StudentDashboard />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;