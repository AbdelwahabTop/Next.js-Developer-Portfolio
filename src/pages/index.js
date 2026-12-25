import Head from "next/head";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Portrait from "@/components/Portrait";
import { profile } from "@/data/profile";
import profilePic from "../../public/images/profile/abdelwahab.webp";

const linkClass =
  "font-medium underline decoration-primaryDark decoration-2 underline-offset-4 hover:decoration-current";

export default function Home() {
  return (
    <>
      <PageHead page="home" />
      <Head>
        <link rel="preload" as="image" href={profilePic.src} fetchPriority="high" />
      </Head>
      {/* 12rem is the header plus the footer, so the hero fills exactly one screen. */}
      <main
        id="main"
        className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-[96rem] items-center justify-between gap-16 px-32 py-8 xl:gap-10 xl:px-24 text-dark dark:text-light lg:px-16 md:px-12 sm:px-8 md:flex-col-reverse md:justify-center md:gap-8"
      >
        <div className="max-w-2xl">
          <p className="font-medium">
            {profile.name}, <span className="text-dark/75 dark:text-light/75">{profile.role}</span>
          </p>
          <h1 className="mt-3 text-[3.25rem] font-bold leading-[1.08] tracking-tight xl:text-5xl md:text-4xl">
            {profile.headline}
          </h1>
          <p className="mt-5 text-lg text-dark/75 dark:text-light/75 md:text-base">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/projects"
              scroll={false}
              className="rounded-lg border-2 border-dark bg-dark px-6 py-2.5 font-semibold text-light transition-colors hover:bg-transparent hover:text-dark dark:border-light dark:bg-light dark:text-dark dark:hover:bg-transparent dark:hover:text-light"
            >
              See my projects
            </Link>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border-2 border-dark px-6 py-2.5 font-semibold transition-colors hover:bg-dark hover:text-light dark:border-light dark:hover:bg-light dark:hover:text-dark"
              >
                View my CV
              </a>
            )}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              Email me
            </a>
          </div>
          <p className="mt-5 text-dark/75 dark:text-light/75">
            {profile.availability}. {profile.location}
          </p>
        </div>
        <Portrait className="h-auto w-80 shrink-0 xl:w-64 md:w-36 md:self-start" />
      </main>
    </>
  );
}
