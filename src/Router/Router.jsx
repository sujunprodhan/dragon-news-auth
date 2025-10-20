import { createBrowserRouter } from 'react-router';
import HomeLayout from '../Layout/HomeLayout';
import About from '../Pages/About';
import Career from '../Pages/Career';
import Home from '../Pages/Home';
import Categorynews from '../Pages/Categorynews';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import AuthLayout from '../Layout/AuthLayout';
import NewsDetails from '../Pages/NewsDetails';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    children: [
      {
        path: '',
        element: <Home></Home>,
      },
      {
        path: '/category/:id',
        element: <Categorynews></Categorynews>,
        loader: ()=> fetch('/news.json'),
        

      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/carrer',
        element: <Career />,
      },
    ],
  },

  {
    path: '/auth',
    element: <AuthLayout/>,
    children: [
      {
        path: '/auth/login',
        element:<Login/>
      },
      {
        path: '/auth/register',
        element:<Register/>
      }
    ]

  },
  {
    path: '/newsdetails/:id',
    element: <NewsDetails/>,
    loader:()=> fetch('/news.json')
  },
  {
    path: '/*',
    element: <h3>Error 404</h3>,
  },
]);

export default router;
