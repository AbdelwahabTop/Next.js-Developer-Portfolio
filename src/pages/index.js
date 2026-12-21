import AnimatedText from "@/components/AnimatedText";
import HireMe from "@/components/HireMe";
import { LinkArrow } from "@/components/icons";
import Layout from "@/components/Layout";
import TransitionEffect from "@/components/TransitionEffect";
import PageHead from "@/components/PageHead";
import { profile } from "@/data/profile";
import Image from "next/image";
import Link from "next/link";
import profilePic from "../../public/images/profile/developer-pic-1.png";
import lightBulb from "../../public/images/svgs/miscellaneous_icons_1.svg";

const linkedin = profile.links.find((link) => link.icon === "linkedin");

export default function Home() {
  return (
    <>
      <PageHead page="home" />
      <TransitionEffect />
      <main id="main" className="flex items-center text-dark w-full min-h-screen dark:text-light ">
        <Layout className="pt-0 md:pt-16 sm:!pt-16">
          <div className="flex items-center justify-between w-full lg:flex-col">
            <div className="w-1/2 md:w-full">
              <Image
                src={profilePic}
                alt={profile.name}
                className="w-full h-auto lg:hidden md:inline-block md:w-full"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              />
            </div>
            <div className="w-1/2 flex flex-col items-center self-center lg:w-full lg:text-center">
              <AnimatedText
                text={profile.headline}
                className="!text-6xl !text-left 
                xl:!text-5xl lg:!text-center lg:!text-6xl md:!text-5xl sm:!text-3xl
                "
              />
              <p className="my-4 text-base font-medium md:text-sm sm:text-xs">
                {profile.intro}
              </p>
              <div className="flex items-center self-start mt-2 lg:self-center">
                <Link
                  href={profile.resumeUrl ?? linkedin.href}
                  target={"_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center rounded-lg border-2 border-solid bg-dark p-2.5 px-6 text-lg font-semibold
                  capitalize text-light hover:border-dark hover:bg-transparent hover:text-dark 
                  dark:bg-light dark:text-dark dark:hover:border-light dark:hover:bg-dark dark:hover:text-light
                  md:p-2 md:px-4 md:text-base
                  "
                  {...(profile.resumeUrl ? { download: true } : {})}
                >
                  {profile.resumeUrl ? "Resume" : "LinkedIn"}{" "}
                  <LinkArrow className={"h-auto ml-1 !w-6 md:!w-4"} />
                </Link>
                <Link
                  href={`mailto:${profile.email}`}
                  target={"_blank"}
                  className="ml-4 text-lg font-medium capitalize text-dark underline dark:text-light md:text-base"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </Layout>

        <HireMe />

        <div className="absolute right-8 bottom-8 inline-block w-24 md:hidden">
          <Image src={lightBulb} alt="" aria-hidden="true" className="w-full h-auto" />
        </div>
      </main>
    </>
  );
}
