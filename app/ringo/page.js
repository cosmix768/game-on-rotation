export default function RingoPage() {
  return (
    <main className="bg-amber-950 flex flex-col w-screenmin-h-screen items-center justify-center p-4">
      <div className="text-5xl ">
        <p className="text-white">
          <span className="text-amber-400">Hello,</span> this is the Ringo page!
        </p>
      </div>
      <div>
        <p className="text-amber-400 text-2xl">
          I'am learning Next.js with <span className="text-white">Shiro</span>,
          and i love <span className="text-pink-400">cute</span>{" "}
          <span className="text-gray-400">rats</span> !
        </p>
      </div>
      <img
        className="mt-4 w-64 h-64 object-cover rounded-full border-4 border-amber-400"
        src="john-doe.webp"
        alt="smol-rat"
      />
      <div className="text-2xl text-center text-amber-400 mt-4">
        <p>And this is my rat</p>
      </div>
    </main>
  );
}
