import './App.css';
import { router } from './router';
import { RouterProvider } from 'react-router-dom';

import { Toaster } from 'react-hot-toast';

function AppContent() {
  return (
    <RouterProvider router={router} />
  );
}

function App() {
  return (
    <>
      <AppContent />
      <Toaster />
    </>
  );
}

export default App;
