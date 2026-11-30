export default function ComicList() {
  return (
    <main className="w-screen min-h-screen min-w-screen bg-black text-white">
      <div className=" flex justify-between items-center bg-gray-950 ">
        <div className="flex items-center gap-1">
          <a className="p-2 hover:bg-gray-700 ">
            <img src="logo.jpg" alt="👾" />
          </a>
          <div className="flex items-center">
            <input
              type="text"
              placeholder="Search..."
              className="p-1 bg-gray-800 text-white rounded-l-sm focus:outline-none"
            ></input>
            <a className="p-1 flex items-center w-8 h-8 bg-indigo-800 text-white rounded-r-sm hover:bg-indigo-700 ">
              <img src="search-icon.png" alt="🔍" />
            </a>
          </div>
          <a className="p-1 flex items-center w-8 h-8 bg-indigo-800 text-white rounded-sm hover:bg-indigo-700 ">
            <img src="down.png" alt="▼" />
          </a>
        </div>
        {/* <div className="flex">
          <a className="flex items-center bg-gray-800 text-white h-14 px-4 py-2 rounded-l-sm hover:bg-gray-700 ">
            Sign in
          </a>
          <a className="flex items-center bg-indigo-800 text-white h-14 px-4 py-2 rounded-r-sm hover:bg-indigo-700 ">
            Register
          </a>
        </div> */}

        <div className="flex items-center">
          <a className="p-2 flex items-center h-full hover:bg-gray-700 colors">
            Favorites
          </a>
          <a className="p-1 flex gap-2 items-center hover:bg-gray-700">
            <img
              src="/john-doe.webp"
              alt="Profile"
              width="32"
              height="32"
              className="rounded-full"
            />
            Profile
          </a>
          <a className="p-2 flex items-center hover:bg-gray-700">Log out</a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 p-4 ">
        <div className="w-11/12 rounded-lg shadow-md bg-gray-950 ">
          <h1 className="flex justify-center text-2xl font-bold mb-2 text-white">
            🔥Popular Now
          </h1>
          <div className="flex items-center justify-center  gap-1 mb-4">
            <div className="w-1/6 h-57 bg-black p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-white p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-yellow-100 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-red-200 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-green-200 p-1 rounded-sm"></div>
          </div>
        </div>
        <div className="w-11/12 rounded-lg shadow-md bg-gray-950 ">
          <h1 className="flex justify-center text-2xl font-bold mb-2 text-white">
            📲 Recent Upload
          </h1>
          <div className="flex items-center justify-center gap-1 mb-4">
            <div className="w-1/6 h-57 bg-black p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-white p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-yellow-100 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-red-200 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-green-200 p-1 rounded-sm"></div>
          </div>
          <div className="flex items-center justify-center gap-1 mb-4">
            <div className="w-1/6 h-57 bg-green-200 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-red-200 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-yellow-100 p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-white p-1 rounded-sm"></div>
            <div className="w-1/6 h-57 bg-black p-1 rounded-sm"></div>
          </div>
        </div>
      </div>
    </main>
  );
}
