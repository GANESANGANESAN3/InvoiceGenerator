import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MainIndex from './indexmain.jsx'
import Maincontent from './mainpage1.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
const router =createBrowserRouter([
     {
      path:'/',
      element:<MainIndex/>
     },
    {
      path:'/mainpage1',
      element:<Maincontent/>

    }
  ]) 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router}/>
 </StrictMode>,
)
