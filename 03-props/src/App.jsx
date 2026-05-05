import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      
      <Card  user="Shreya" age = {19} img ="https://images.unsplash.com/photo-1775735478842-c3bbcf5d2618?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1Mnx8fGVufDB8fHx8fA%3D%3D" />
      <Card  user="Mayank" age = {25} img ="https://images.unsplash.com/photo-1776715139572-ae3d62ce6f6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2OXx8fGVufDB8fHx8fA%3D%3D" />
      <Card  user="Akshatha" age = {21} img="https://images.unsplash.com/photo-1776604199281-4b85dfd26fc7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5MHx8fGVufDB8fHx8fA%3D%3D" />
    </div>
  )
}

export default App