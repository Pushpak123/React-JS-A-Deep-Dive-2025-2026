import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import{createBrowserRouter,RouterProvider} from 'react-router-dom';
import { Create } from './components/Create';
import { Update } from './components/Update';
import { ReadAll } from './components/ReadAll';
import { Read } from './components/Read';
import { Delete } from './components/Delete';
import { A } from './components/A';
import { B } from './components/B';
import { NotFound } from './components/NotFound';

const routes=createBrowserRouter([
  {path:'/',element:'/App'},
 {  path: '/create', element: <Create/>  }, 
  {  path: '/update/:abc/:dept', element: <Update/>  }, 
   {  path: '/readAll', element: <ReadAll/>  }, 
 {  path: '/read/:id', element: <Read/>  }, 
  {  path: '/delete', element: <Delete/>  },
  {path:'/goToA',element:<A/>},
   {  path: '/goToB', element: <B/>  },  
   
   {  path: '*', element: < NotFound />  } 
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <RouterProvider router={routes}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
