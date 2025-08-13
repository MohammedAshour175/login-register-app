import React from 'react'
import { createBrowserRouter, Router, RouterProvider } from 'react-router'
import Layout from './Components/Layout/Layout'
import Home from './Pages/Home/Home';
import Register from './Pages/Register/Register';
import Login from './Pages/Login/Login';
import NotFound from './Components/NotFound/NotFound';
import { Toaster } from 'react-hot-toast';
import PostsDetails from './Pages/PostsDetails/PostsDetails';
import { UserContextProvider } from './Context/UserContext';
import EditProfile from './Pages/EditProfile/EditProfile';
import { ProtectedRouting } from './ProtectedRouting/ProtectedRouting';

export default function App() {
  let Routes = createBrowserRouter([{
    path: "/", element: <Layout />, children: [
      { index: true, element: <ProtectedRouting> <Home /> </ProtectedRouting> },
      { path: "postDetail/:id", element: <ProtectedRouting><PostsDetails /></ProtectedRouting> },
      { path: "editProfile", element: <ProtectedRouting><EditProfile /></ProtectedRouting> },
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "*", element: <NotFound /> },


    ]
  }])
  return (<>
    <UserContextProvider>
      <RouterProvider router={Routes} />
      <Toaster />
    </UserContextProvider>

  </>
  )
}
