import React from 'react'
const App = () => {
  //For javascript console log
  console.log('App component rendered') // This log statement helps to track when the App component is rendered in the console.
  type User = {
    username: string,
    password: number
    age?: number // The age property is optional, as indicated by the '?' symbol.
  }

  let user1: { username:string, password:number, age?: number } = { username: 'soyab', password: 123456, age: 25} // This is an object that adheres to the User type, with an optional age property included.
  let user2: { username:string, password:number, age?: number } = { username: 'neha', password: 123456} 
  let user3: { username:string, password:number, age?: number } = { username: 'somnath', password: 123456, age: 30}


  return (
    //For html part
    <>
      <h1>Welcome to MERN App</h1>
      <h2>hello, username: {user1.username}<br /> password: {user1.password} <br /> age: {user1.age}</h2>

      <h2>hello, username: {user2.username}</h2>
      <h3> password: {user2.password}</h3>
      <h3> age: {user2.age ? user2.age : 'Not specified'}</h3>

      <h2>hello, username: {user3.username}<br /> password: {user3.password} <br /> age: {user3.age}</h2>
      
    </>/* This is a React Fragment, which allows you to group multiple elements without adding extra nodes to the DOM. */
  )
}

export default App // This is the main App component that serves as the entry point for the React application. It currently displays a simple welcome message. You can expand this component to include routing, state management, and other features as needed for your MERN stack application.