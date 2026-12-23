import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Patients from './Patients'
import Navbar from './Navbar'
import AddDoctors from './AddDoctors'

export default function () {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element/>
      <Route path='/add-doctor' element={<AddDoctors/>}/>
      <Route path='/patients' element={<Patients/>}/>
    </Routes>
    </BrowserRouter>
  )
}

// import React from 'react'
// import Navbar from './Navbar'
// import DoctorCard from './DoctorCard'
// import Patients from './Patients'
// export default function App() {
//   return (
//     <div><Navbar/>
//     <Patients/>
//     {/* <DoctorCard 
//     name="revathi"
//     age="34"
//     gender="female" 
//     specialization="heart"/>
//     <DoctorCard
//     name="raju"
//     age="35"
//     gender="male" 
//     specialization="eye"/>
//     <DoctorCard
//     name="ravi"
//     age="33"
//     gender="male" 
//     specialization="lungs"/> */}
//     {/*DoctorLogic */}
    
    
//     </div>
//   )
// }
