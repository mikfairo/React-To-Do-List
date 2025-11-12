import { useReducer, useState } from 'react'
import './index.css'
import {  } from 'react-icons'

function ActivitiesReducer(state, action) {
  switch (action.type) {
    case "edit":
      console.log("edited")
    case "add":
      console.log("added")
    case "delete":
      console.log("deleted")
    case "mark-complete":
      console.log("marked complete")
    case "mark-incomplete":
      console.log("marked incomplete")
  }
}
function App() {
 
  const initialActivities = [
    {
      activityName: "Do laundry",
      complete: false
    },
    {
      activityName: "Wash dishes",
      complete: true
    }
  ]
  const [activities, dispatch] = useReducer(ActivitiesReducer, initialActivities)
  
  return (
    <div className='h-full w-full bg-amber-200'>
      <h1 className='text-center text-4xl'>To Do List</h1>
    <div className='bg-amber-500 w-3/4 h-3/4 rounded-2xl shadow-2xl shadow-amber-950 place-self-center p-6 mt-10'>
      <h1 className='text-center text-2xl'>Activities</h1>
      <div className='bg-amber-100 w-7/8 h-3/4 rounded-2xl shadow-2xl shadow-amber-950 place-self-center p-12 mt-10'>
        
      </div>
    </div>
    </div>
  )
}

export default App
