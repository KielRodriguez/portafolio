import './App.css'

import Profile from './components/Profile'

function App() {
  const fullName: string = 'Kiel Rodriguez'
  const role: string = 'Cloud & DevOps Engineer'
  const yearsOfExperience: number = 8

  return (
    <Profile 
      fullName={fullName} 
      role={role} 
      yearsOfExperience={yearsOfExperience} 
    />
  )
}

export default App
