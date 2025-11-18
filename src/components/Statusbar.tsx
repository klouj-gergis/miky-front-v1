

const Statusbar = () => {
  return (
    <div className="w-full  h-96 flex justify-center items-center">
      <div className="w-5/6 bg-linear-to-br from-[#110D15] to-[#0D0D0E] border-2 border-[#28252C] rounded-2xl p-10">
        <ul className="flex justify-between text-white">
          <li className="flex flex-col items-center gap-2">
            <h3 className="text-xl font-bold text-accent">Projects</h3>
            <p>500+</p>
          </li>
          <li className="flex flex-col items-center gap-2">
            <h3 className="text-xl font-bold text-accent">Hours Edited</h3>
            <p>500+</p>
          </li>
          <li className="flex flex-col items-center gap-2">
            <h3 className="text-xl font-bold text-accent">Clients</h3>
            <p>500+</p>
          </li>
          <li className="flex flex-col items-center gap-2">
            <h3 className="text-xl font-bold text-accent">Coffee consumed</h3>
            <p>500+</p>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Statusbar
