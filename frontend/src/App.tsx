import { useEffect, useState } from 'react'
import './App.css'

interface User {
  id: number
  firstname: string
  lastname: string
}

function App() {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {

        fetch('http://127.0.0.1:8000/api/users/')
            .then(response => response.json())
            .then(data => {
                setUsers(data)
            })
            .catch(error => {
                console.error('Error:', error)
            })

    }, [])

  return (
    <>
      <section id="center">
        <div>
          <h1>IssueTracker</h1>
          <h2>Users</h2>
            {users.map(user => (
                <p key={user.id}>
                    {user.firstname} {user.lastname}
                </p>
            ))}
        </div>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
