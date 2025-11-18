

const About = () => {
  return (
    <div className="w-full h-screen flex justify-around items-center">
      <div className="flex flex-col items-start justify-start w-2/6 gap-4 ">
        <h1 className="text-4xl font-bold text-accent mb-4">About Me</h1>
        <p className="text-white text-lg">
          Hello! I'm Miky, a passionate video editor with over 5 years of experience in crafting compelling visual stories. I specialize in various editing styles, from cinematic to fast-paced cuts
        </p>
        <div className="bg-background rounded-4xl border-2 border-accent flex items-center gap-2 px-4 py-2">
          <p>Available for work</p>
          <div className="w-2 h-2 rounded-full bg-green-500 relative">
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-400 opacity-75 animate-ping"></span>
          </div>
        </div>
      </div>
      <img src="/about.jpg" alt="About Image" className="h-4/6 border-2 border-white rounded-2xl " />
    </div>
  )
}

export default About
