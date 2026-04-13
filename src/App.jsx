import { useState } from 'react'
import Navbar from './component/navbar'
import Manager from './component/Manager'
import Footer from './component/footer'
function App() {
  return (
    <>
      <Navbar />
      <div className="  py-8 bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]">
        <Manager />
      </div>


      <Footer />
    </>
  )
}

export default App
