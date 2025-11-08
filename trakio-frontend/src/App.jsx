import './App.css'
import Home from './pages/homePage'
import LoginPage from './pages/loginPage';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

function App() {

  const router = createBrowserRouter([
    // Public Routes
    {
      path: '/',
      element: (
        <LoginPage />
      ),
    },
    {
      path: '/home',
      element: (
        <Home />
      ),
    },
  ]);

    return (
    <div className="bg-gray-100 min-h-screen">
      <RouterProvider router={router} />
    </div>
  )
}

export default App
