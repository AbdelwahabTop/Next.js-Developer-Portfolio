import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Certification from "@/components/Certification";
import Achievements from "@/components/Achievements";
import Layout from "@/components/Layout";
import Recommendations from "@/components/Recommendations";
import Skills from "@/components/Skills";
import TransitionEffect from "@/components/TransitionEffect";
import PageHead from "@/components/PageHead";
import { profile } from "@/data/profile";
import Image from "next/image";
import React from "react";
import profilePic from "../../public/images/profile/abdelwahab-crop.jpeg";

const about = () => {
  return (
    <>
      <PageHead page="about" />
      <TransitionEffect />
      <main id="main" className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <h1 className="sr-only">About {profile.name}</h1>
          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            {/* Paragraph */}
            <div className="col-span-5 flex flex-col items-start justify-center xl:col-span-4 md:order-2 md:col-span-8">
              <h2 className="mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75">
                Biography
              </h2>
              {profile.bio.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-4 font-medium">
                  {paragraph}
                </p>
              ))}
              <h3 className="mb-2 font-bold">{profile.bio.servicesTitle}</h3>
              <ul className="mb-4 list-disc space-y-2 pl-5 font-medium">
                {profile.bio.services.map((service) => (
                  <li key={service.title}>
                    <strong>{service.title}:</strong> {service.text}
                  </li>
                ))}
              </ul>
              <p className="font-medium">
                <strong>Tech:</strong> {profile.bio.tech}
              </p>
            </div>
            {/* Image */}
            <div
              className="col-span-3 relative h-max rounded-2xl border-2 border-solid border-dark bg-light p-8 
            dark:bg-dark dark:border-light xl:col-span-4 md:order-1 md:col-span-8"
            >
              <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark dark:bg-light" />
              <Image
                src={profilePic}
                alt={profile.name}
                className="w-full h-auto rounded-2xl"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>

          <Experience />
          <Recommendations />
          <Achievements />
          <Skills />
          <Certification />
          <Education />
        </Layout>
      </main>
    </>
  );
};

export default about;
