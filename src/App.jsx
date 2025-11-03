import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Table from './table/CreateTable'
import CreateTable from './table/CreateTable'
import CreateForm from './form/CreateForm';
import Delete from './delete/Delete';


function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element:<CreateTable/>
    },
    {
      path: "update",
      element:<CreateForm/>
     },
   {
    path: "update/:id",
    element:<CreateForm/>
   },
   {
    path: "delete/:id",
    element:<Delete/>
   },
  ]);
    
    return (
     <>
        <RouterProvider router={router}/>
     </>
    )
  }
  
  export default App