import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Recipes from './Components/Recipes/Recipes'
import RecipePage from './Components/Recipes/RecipePage'

function App() {
  let route = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Recipes /> },
        { path: 'recipe-page', element: <RecipePage /> },
      ]
    }
  ], { basename: '/sec-assignment/' })

  return (
    <>
      <RouterProvider router={route} />
    </>
  )
}

export default App