import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  // useEffect(()=>{
  //   setLocalStorage()
  //   // getLocalStorage()
  // },)


  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const {userData, setUserData} = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser")
    if (loggedInUser) {
      const userdata = JSON.parse(loggedInUser)
      setUser(userdata.role)
      setLoggedInUserData(userdata.data)
      }
      
    },[]
  );
  

  // console.log(userData)

  const handleLogin = (email, password)=>{
    if (email == 'admin@me.com' && password =='123') {
      setUser('admin')
      const { admin } = getLocalStorage()
      const adminData = admin?.[0]
      setLoggedInUserData(adminData)
      localStorage.setItem('loggedInUser', JSON.stringify({role:'admin', data: adminData}))
    } else if (userData) {
      const employee = userData?.find((e) => email === e.email && password === e.password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({role:'employee', data:employee}))
      } else {
      alert("Invalid Credentials")
    }
    } 
  }

  

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} data={loggedInUserData} /> : user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null}
    </>
  )
}

export default App
