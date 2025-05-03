import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex p-8 pb-20 sm:p-0 font-[family-name:var(--font-geist-sans)] select-none">
        <div className="w-1/2 hidden sm:block">
          <img className="photo" src="/photo_main.jpg"/>
        </div>
        <article className="w-full sm:w-1/2 flex flex-col items-center justify-center">
            <header
                className="mt-4 text-balance text-2xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-6xl"
            >Elena Konstantinova</header>
            <img className="photo w-half-screen sm:hidden mt-5 mb-1" src="/photo_main.jpg"/>
            <p className="mt-1 text-balance text-1xl text-gray-700 dark:text-gray-200 sm:text-2xl">Software Engineer</p>
            <Link href="/about"
                  className="mt-6 bg-black border-0 text-white px-16 py-1.5 hover:bg-white h-9 box-border hover:border hover:border-black hover:text-black
                  dark:bg-white dark:text-black hover:dark:border-white hover:dark:bg-black hover:dark:text-white">
                <button>Reach out</button>
            </Link>
        </article>
    </div>
  );
}
