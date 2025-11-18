import About from "./components/About"
import Hero from "./components/Hero"
import Statusbar from "./components/Statusbar"
import QuoteSection from "./components/Quote"

function App() {
  

  return (
    <div className="bg-linear-to-br from-[#09010F] to-[#000000] min-h-screen">
      <Hero />
      <Statusbar />
      <About />
      <QuoteSection />
    </div>
  )
}

export default App
