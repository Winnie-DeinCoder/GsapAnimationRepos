import NavBar from "./Components/NavBar/NavBar"
import { ScrollTrigger, SplitText } from "gsap/all"
import { gsap } from "gsap"
import Hero from "./Components/NavBar/Hero"


gsap.registerPlugin(ScrollTrigger, SplitText)

function App() {
  
  return (
    <>
      <main>
        <NavBar/>
        <Hero/>
      </main>
    </>
  )
}

export default App
