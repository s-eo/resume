import Link from "next/link";
import SwitchTheme from "@/app/components/SwitchTheme";
import {Further, Previous} from "@/app/components/PrevioiusFurther";

export default function Home() {
  return (
    <div className="main-layout flex px-0 py-8 sm:py-0 sm:px-8">
        <Previous  url={'/contacts'}/>
        <img className="photo w-1/2 hidden sm:block self-center" src="/photo_main.jpg"/>
        <article className="flex flex-col w-full justify-start items-center sm:article-layout">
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
            <div className="sm:absolute top-8 right-8">
                <SwitchTheme/>
            </div>
        </article>
        <Further url={'/about'}/>
    </div>
  );
}
