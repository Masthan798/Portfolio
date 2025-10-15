import React from 'react';
import './index.css';
import Navbar from './Components/Navbar/Navbar';
import AppRoutes from './Routes/AppRoutes';
import Footer from './Components/Footer/Footer';


const App = () => {
  return (
    <div id='App_Component_Section'>
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  );
};

export default App;
