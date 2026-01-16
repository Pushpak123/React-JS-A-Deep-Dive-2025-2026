import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ReadAll from './components/ReadAll';
import ChangeStatus from './components/ChangeStatus';
import Create from './components/Create';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const routes = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/readAll', element: <ReadAll /> },
  { path: '/changeStatus/:id', element: <ChangeStatus /> },
  { path: '/create', element: <Create /> },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={routes} />
  </React.StrictMode>
);
