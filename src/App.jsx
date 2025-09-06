import { useState } from "react";

function App() {
  const [popup, setpopup] = useState(false);
  const [compteur, setcompteur] = useState(0);
  const [starter, setstarter] = useState(0);
  function handleSubmit(e) {
    e.preventDefault();
    const value = Number(starter);
    if (!isNaN(value)) {
      setcompteur(value);
      setpopup(false);
    } else {
      alert("Veuillez entrer un nombre valide !");
    }
  }

  return (
    <>
      <div className="flex items-center ml-40 h-fit m-8  ">
        <div className="rounded-tl-lg rounded-tr-lg rounded-bl-lg w-min bg-[#e6c7c2]  border-1 py-8 px-4 flex justify-center-safe">
          <div className="flex flex-col justify-items-center">
            <h1 className="font-serif text-5xl text-white font-extrabold w-max">
              Control Panel
            </h1>
            <button
              className=" bg-[#90A8C3] m-8 p-2 w-80 h-20 mx-auto border-2 text-6xl rounded-sm  hover:bg-[#44879F] hover: border-black "
              onClick={() => setcompteur(compteur + 1)}
            >
              ADD 1
            </button>
            <button
              className="bg-[#ADA7C9] m-8 mx-auto p-2 w-80 h-20 border-2 text-6xl rounded-sm  hover:bg-[#5E81A8] hover: border-black"
              onClick={() => setcompteur(compteur - 1)}
            >
              REMOVE 1
            </button>
            <button
              className="bg-[#ADA7C9] m-8 p-2 mx-auto w-80  not-last-of-type:h-20 border-2 text-6xl rounded-sm  hover:bg-[#7E74AA] hover: border-black"
              onClick={() => setcompteur(0)}
            >
              RESET
            </button>

            <button
              className="bg-[#D7B9D5] m-8 p-2 w-80 mx-auto h-20 border-2 text-6xl rounded-sm  hover:bg-[#B680B3] hover: border-black"
              onClick={() => setpopup(true)}
            >
              1.2.3
            </button>
          </div>
        </div>
        {popup && (
          <form
            className="bg-[#e6c7c2] border-l-0 mt-93 hover:text-8xlblack border-1 p-9 rounded-r-lg w-120 shadow-lg shadow-2x80 p-fit-content text-center "
            onSubmit={handleSubmit}
          >
            <h1 className="text-4xl font-mono mb-8">Define a number </h1>

            <input
              onChange={(e) => setstarter(e.target.value)}
              placeholder="Number"
              type="number"
              className="bg-[#e8ccd7]"
            ></input>
            <button
              className="bg-[#e68fac ] m-8 p-2 w-fit border-2 rounded-sm  hover:bg-[#cf6ba9] hover:text-amber-50 hover:border-2 hover:border-black "
              type="submit"
            >
              submit
            </button>
          </form>
        )}
        <div className="border-1 bg-[#e6c7c2] rounded-lg flex flex-col items-center p-8 ml-60 shadow-xl shadow-xl/80">
          <h1 className="bg-[#D7B9D5]  font-extrabold font-serif text-8xl p-2 w-fit border-2 rounded-lg mb-6">
            COUNT FOR HOUR
          </h1>
          <div className=" text-9xl h-40 p-2 bg-white  w-fit border-2 rounded-lg flex items-center ">
            {compteur}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
