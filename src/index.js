import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
// import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
// import App1 from './App1';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
// import Home from './Component/Home';
// import About from './Component/About';
// import Login from './Component/Login';
// import Reg from './Component/Reg';
import Nav from './Component/Nav';
// import Contactus from './Component/Contactus';
// import Productd from './Component/Productd';
import Error from './Component/Error';
import React from 'react';
// import About1 from './Component/About1';

const Home = React.lazy(()=>import('./Component/Home'));
const Reg = React.lazy(()=>import('./Component/Reg'));
const About = React.lazy(()=>import('./Component/About'));
const Contactus = React.lazy(()=>import('./Component/Contactus'));
const Login = React.lazy(()=>import('./Component/Login'));
const Productd = React.lazy(()=>import('./Component/Productd'));
const About1 = React.lazy(()=>import ('./Component/About1'));
const Form = React.lazy(()=>import ('./Component/Form'));

// 24-09-25
const router = createBrowserRouter([
  
  {
    index:'/',
    element:<Nav/>,
    children:[
  {
    index:true,
    element:<React.Suspense><Home/></React.Suspense>
  },
  {
    path:'/about',
    element:<React.Suspense><About/></React.Suspense>
  },
  {
    path:'/about1',
    element:<React.Suspense><About1/></React.Suspense>
  },
  {
    path:'/home',
    element:<React.Suspense><Home /></React.Suspense>
  },
  {
    path:'/contactus',
    element:<React.Suspense><Contactus /></React.Suspense>
  },
  {
    path:'/login',
    element:<React.Suspense><Login /></React.Suspense>
  },
  {
    path:'/reg',
    element:<React.Suspense><Reg/></React.Suspense>
  },
  {
    path:'/form',
    element:<React.Suspense><Form/></React.Suspense>
  },
  {
    path:'/productd/:pid',
    element:<React.Suspense><Productd /></React.Suspense>
  },
  {
    path:'*',
    element:<Home/>
  }
],
  errorElement : <Error/>
},
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <App/>

  // 23-09-2025
  // <App1/>

  // 24-09-25
  <RouterProvider router = {router}/>
);

reportWebVitals();