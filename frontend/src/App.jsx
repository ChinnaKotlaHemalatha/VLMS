import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';  // Import Navbar
import AppRoutes from './routes/AppRoutes';
const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />       {/* Add Navbar here */}
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};
export default App;




/*import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;*/