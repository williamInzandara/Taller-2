export default function Home() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-10">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Card Oscura */}
        <div className="grid grid-rows-[auto_1fr_auto] bg-gray-900 text-white rounded-3xl p-6 w-80 shadow-xl">
          
          <div className="h-32 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500"></div>

          <div className="mt-4 grid gap-3">
            <h2 className="text-xl font-semibold">Liam O'Connor</h2>
            <p className="text-gray-400 text-sm">Visual Artist</p>

            <div className="grid grid-cols-3 text-sm mt-2">
              <div>⭐ 5.0</div>
              <div>$99</div>
              <div>12m</div>
            </div>
          </div>

          <button className="mt-4 bg-blue-500 rounded-xl py-2">
            Get In Touch
          </button>
        </div>

        {/* Card Clara */}
        <div className="grid grid-rows-[auto_1fr_auto] bg-white text-gray-800 rounded-3xl p-6 w-80 shadow-xl">
          
          <div className="h-32 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-500"></div>

          <div className="mt-4 grid gap-3">
            <h2 className="text-xl font-semibold">Alex Turner</h2>
            <p className="text-gray-500 text-sm">Creative Director</p>

            <div className="grid grid-cols-3 text-sm mt-2">
              <div>⭐ 5.0</div>
              <div>$150</div>
              <div>24m</div>
            </div>
          </div>

          <button className="mt-4 border border-gray-300 rounded-xl py-2">
            Get In Touch
          </button>
        </div>

      </div>
    </div>
  );
}
