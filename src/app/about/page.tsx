import {Further, Previous} from "@/app/components/PrevioiusFurther";

export default function AboutPage() {
  return (
      <>
          <style>{`
            .main-layout { background-color: #b4b1ab; }
         `}</style>
          <div className="main-layout p-2 sm:p-32 sm:flex sm:justify-around dark:bg-black">
              <Previous  url={'/'}/>
              <article className="sm:article-layout">
                  <header className="mt-4 text-balance text-2xl font-semibold tracking-tight text-gray-900 sm:text-6xl dark:text-gray-200"
                  >About me
                  </header>
                  <p className="mt-8 sm:mt-12 text-balance text-1xl text-gray-700 sm:text-2xl dark:text-white">Experienced Frontend Developer
                      with a
                      strong desire to make a mark in Israel&#39;s IT industry. Committed to crafting user centric web
                      solutions
                      and collaborating with innovative teams for impactful projects.</p>
              </article>
              <div className="sm:w-1/3 mt-8 sm:mt-0">
                  <img className="photo" src="/photo_about.jpg"/>
              </div>
              <Further url="/experience" />
          </div>
      </>
  );
}
