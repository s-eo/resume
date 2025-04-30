export default function Home() {
  return (
    <div className="min-h-screen flex p-8 pb-20 sm:p-10 font-[family-name:var(--font-geist-sans)] select-none">
        <div className="w-1/2 ">
          <img className="photo"/>
        </div>
        <article className="w-1/2 flex flex-col items-center justify-center">
            <header className="mt-4 text-balance text-2xl font-semibold tracking-tight text-gray-900 sm:text-6xl"
            >Elena Konstantinova</header>
            <p className="mt-1 text-balance text-1xl text-gray-700 sm:text-2xl">Software Engineer</p>
            <button className="mt-6 bg-black border-0 text-white px-16 py-1.5">Reach out</button>
        </article>
    </div>
  );
}
