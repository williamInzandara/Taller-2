export default function Home() {
  return (
    <div className="min-h-screen bg-slate-300 flex items-center justify-center p-10">

      <div className="bg-slate-200 rounded-[40px] p-16 flex gap-16 shadow-inner">

        {/* DARK CARD */}
        <div className="w-[350px] bg-[#0f1b2d] rounded-[30px] p-6 shadow-2xl relative">

          <div className="relative h-40 rounded-[25px]">
            <div className="absolute inset-0 rounded-[25px] overflow-hidden">
              <img
                src="https://i.ytimg.com/vi/bfPgz_BKMMY/mqdefault.jpg"
                alt="Background"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-[145px] right-4 bg-black/60 backdrop-blur-md text-white px-4 py-1 rounded-full flex items-center gap-2 text-sm shadow-md z-30">
              <div className="w-5 h-5 bg-blue-500 rounded-md flex items-center justify-center text-xs font-bold">
                ✓
              </div>
              Things
            </div>

            <img
              src="https://kryptos72.com/assets/img/author-1@2x.jpg"
              alt="Avatar"
              className="absolute -bottom-10 left-6 w-20 h-20 rounded-full border-4 border-[#0f1b2d] object-cover shadow-xl z-40"
            />
          </div>

          <div className="mt-14">

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-white text-xl font-semibold">
                  Liam O'Connor
                </h2>
                <p className="text-slate-400 text-sm">
                  Visual Artist
                </p>
              </div>

              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white">
                📌
              </div>
            </div>

            <div className="flex justify-between mt-6 text-sm">

              {/* Rating */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-yellow-400">
                  ⭐
                  <span className="text-white">5.0</span>
                </div>
                <span className="text-slate-400 text-xs">Rating</span>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-blue-400">
                  🚩
                  <span className="text-white">$99</span>
                </div>
                <span className="text-slate-400 text-xs">Hours</span>
              </div>

              {/* Month */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-purple-400">
                  🕒
                  <span className="text-white">12m</span>
                </div>
                <span className="text-slate-400 text-xs">Month</span>
              </div>

            </div>

            <button className="mt-8 w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 text-white font-semibold shadow-lg hover:scale-105 transition">
              Get In Touch
            </button>

          </div>
        </div>



        {/* LIGHT CARD */}
        <div className="w-[350px] bg-white rounded-[30px] p-6 shadow-xl relative">

          <div className="relative h-40 rounded-[25px]">
            <div className="absolute inset-0 rounded-[25px] overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT697x2cOdV5qc7RWHrrXl_4CNCiUNXxX_W_w&s"
                alt="Background"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-[145px] right-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full shadow-md flex items-center gap-2 text-sm font-medium text-gray-700 z-30">
              <div className="w-5 h-5 bg-yellow-400 rounded-sm rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rotate-[-44deg]"></div>
              </div>
              Sketch
            </div>

            <img
              src="https://distritolegalcr.com/wp-content/uploads/2021/10/designer-avatar.png"
              alt="Avatar"
              className="absolute -bottom-10 left-6 w-20 h-20 rounded-full border-2 border-white object-cover shadow-xl z-40"
            />
          </div>

          <div className="mt-14">

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-slate-800 text-xl font-semibold">
                  Alex Turner
                </h2>
                <p className="text-slate-500 text-sm">
                  Creative Director
                </p>
              </div>

              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                📌
              </div>
            </div>

            <div className="flex justify-between mt-6 text-sm">

              {/* Rating */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-yellow-500">
                  ⭐
                  <span className="text-slate-700">5.0</span>
                </div>
                <span className="text-slate-400 text-xs">Rating</span>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-blue-500">
                  🚩
                  <span className="text-slate-700">$150</span>
                </div>
                <span className="text-slate-400 text-xs">Hours</span>
              </div>

              {/* Month */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-purple-500">
                  🕒
                  <span className="text-slate-700">24m</span>
                </div>
                <span className="text-slate-400 text-xs">Month</span>
              </div>

            </div>

            <button className="mt-8 w-full py-3 rounded-full border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition">
              Get In Touch
            </button>

          </div>
        </div>

      </div>
    </div>
  )
}