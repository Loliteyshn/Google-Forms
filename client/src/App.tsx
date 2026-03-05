import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/Home/HomePage'
import { NewFormPage } from './pages/NewForm/NewFormPage'
import { FillForm } from './pages/FillForm/FillFormPage'
import { ResponsesPage } from './pages/Responses/ResponsesPage'
import { Header } from './components/Header/Header'

function App() {

  return (
    <div>
      <Header />
      <div className='app-div'>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/forms/new' element={<NewFormPage />} />
          <Route path='/forms/:id/fill' element={<FillForm />} />
          <Route path='/forms/:id/responses' element={<ResponsesPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
