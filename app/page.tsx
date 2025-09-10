import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex justify-center items-center p-10">
      <div className="grid grid-cols-12 gap-6 max-w-6xl w-full">

        {/* Noticia principal */}
        <div className="col-span-9 row-span-2 bg-white rounded-2xl shadow-md p-6 flex gap-6">
          <div className="w-200 h-80 rounded-xl bg-gray-200 overflow-hidden">
            <img
              src="/Lampara.png"
              alt="lamp"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between">
            <h2 className="text-xl font-semibold text-gray-800 leading-snug">
              Green plants are going to Extinct about 500 times faster than they
              should, Study finds
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              If you are the sort of person who just can not keep a plant alive,
              you are not alone according to a new study...
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                <img
                  src="/Cara.png"
                  alt="author"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-600 text-sm">
                Alexander Parkinson • Jun 20, 2019
              </p>
            </div>
          </div>
        </div>

        
        {/* Categorías */}
       <div className="col-span-3 row-span-2 bg-white rounded-2xl shadow-md p-6 flex flex-col gap-6">

        {/* Global */}
        <div className="relative">
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-15 h-7">
            <img src="/global.png" alt="global icon" className="w-full h-full object-contain" />
          </div>
          <div className="p-3 ml-6 rounded-xl border flex items-center text-sm bg-gray-50 text-gray-600 border-gray-200">
            <span>Global</span>
          </div>
        </div>

        {/* Business */}
        <div className="relative">
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-15 h-7">
            <img src="/busines.png" alt="business icon" className="w-full h-full object-contain" />
          </div>
          <div className="p-3 ml-6 rounded-xl border flex items-center text-sm bg-gray-50 text-gray-600 border-gray-200">
            <span>Business</span>
          </div>
        </div>

        {/* Entertainment */}
        <div className="relative">
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-15 h-7">
            <img src="/entertaimen.png" alt="entertainment icon" className="w-full h-full object-contain" />
          </div>
          <div className="p-3 ml-6 rounded-xl border flex items-center text-sm bg-gray-50 text-gray-600 border-gray-200">
            <span>Entertainment</span>
          </div>
        </div>

        {/* Sports */}
        <div className="relative">
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-15 h-7">
            <img src="/sport.png" alt="sports icon" className="w-full h-full object-contain" />
          </div>
          <div className="p-3 ml-6 rounded-xl border flex items-center text-sm bg-gray-50 text-gray-600 border-gray-200">
            <span>Sports</span>
          </div>
        </div>

        {/* Health */}
        <div className="relative">
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-15 h-7">
            <img src="/health.png" alt="health icon" className="w-full h-full object-contain" />
          </div>
          <div className="p-3 ml-6 rounded-xl border flex items-center text-sm bg-gray-50 text-gray-600 border-gray-200">
            <span>Health</span>
          </div>
        </div>

      </div>



        {/* Noticia pequeña */}
        <div className="col-span-4 row-span-3 bg-white rounded-2xl shadow-md p-6">
          <div className="w-full h-40 rounded-xl bg-gray-200 overflow-hidden">
            <img
              src="/tasa.png"
              alt="coffee"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-5">
            <h3 className="font-semibold text-gray-800">
              How to make the perfect morning coffee, according to the Science
            </h3>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                <img
                  src="/perfil.png"
                  alt="author"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-gray-500">Tara Gibson • Jul 13, 2019</p>
            </div>
          </div>
        </div>

        {/* Barra de búsqueda */}
        <div className="col-span-4 row-span-1 bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4">
          <div className="flex items-center bg-gray-50 rounded-xl border p-2 ">
            <span className="text-gray-400 ml-2 flex-1">Search for articles</span>
            <div className="bg-blue-500 text-white rounded-lg p-2">🔍</div>
          </div>
          <div className="flex gap-4 mt-4 text-sm text-gray-500 justify-between">
            <span>#Politics</span>
            <span>#Science</span>
            <span>#Movies</span>
            <span>#Technology</span>
          </div>
        </div>

        {/* Noticia mini */}
        <div className="col-span-4 row-span-1 bg-white rounded-2xl shadow-md p-4 flex gap-3 items-center">
          <div className="w-60 h-30 rounded-xl bg-gray-200 overflow-hidden">
            <img
              src="/Edificio.png"
              alt="short film"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">An Inspiring Short Film</h3>
            <p className="text-gray-500 text-sm">80,989 views</p>
          </div>
        </div>

        {/* Perfil */}
        <div className="col-span-5 row-span-2 bg-white rounded-2xl shadow-md p-6 flex justify-center items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden">
            <img
              src="/lado.png"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-800">Alex Morrison</h3>
            <p className="text-sm text-gray-500">Senior Journalist</p>
            <div className="flex gap-6 mt-3 text-sm text-gray-600">
              <span>Articles: <b>34</b></span>
              <span>Followers: <b>980</b></span>
              <span>Rating: <b>8.9</b></span>
            </div>
            <div className="flex gap-3 mt-4">
              <div className="px-4 py-2 border rounded-lg text-sm text-gray-600">
                Chat
              </div>
              <div className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm">
                Follow
              </div>
            </div>
          </div>
        </div>

        {/* Navegación */}
        <div className="col-span-3 row-span-1 flex justify-center space-x-15">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md">
            ⬅️
          </div>
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md">
            ➡️
          </div>
        </div>

        {/* Tags con botones (ahora spans) */}
        <div className="col-span-3 row-span-1 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col space-y-2">
            {/* Primera fila de tags */}
            <div className="flex flex-wrap justify-center space-x-2">
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm">Donald Trump</span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm">USA</span>
            </div>
            {/* Segunda fila de tags */}
            <div className="flex flex-wrap justify-center space-x-2">
              <span className="px-4 py-2 rounded-lg border text-sm bg-blue-50 text-blue-600 border-blue-200">Politics</span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm">2020</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
