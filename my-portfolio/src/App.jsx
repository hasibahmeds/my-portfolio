
import { useState } from 'react';
import './App.css';
import LoadingScreen from './components/LoadingScreen';
import "./index.css";
import HeaderLeft from './components/sections/HeaderLeft';
import Home from './components/sections/Home';
import Background from './components/sections/Background';
import Experience from './components/sections/Experience';
import About from './components/sections/About';
import Contact from './components/sections/Contact';



function App() {
  const [isLoaded, setIsLoaded] = useState(false);




  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)}/>}

      <div className={`min-h-screen flex w-full bg-black text-gray-100 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          <HeaderLeft/>

        <main className='flex-[3]'>
          <Home/>
          <Experience/>
          <Background/>
          <About/>
          <Contact/>
          
        </main>

        </div>
    </>
  )
}

export default App
