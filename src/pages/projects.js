import React from "react";
import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { FeaturedProject, ProjectCard } from "@/components/ProjectCard";
import TransitionEffect from "@/components/TransitionEffect";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <>
      <PageHead page="projects" />
      <TransitionEffect />
      <main id="main" className="w-full mb-16 flex flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="My Projects"
            className="mb-16 xl:text-6xl lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl !leading-tight"
          />

          <div className="grid grid-cols-12 gap-24 gap-y-32 xl:gap-x-16 lg:gap-x-8 md:gap-y-24 sm:gap-x-0">
            {projects.map((project) =>
              project.featured ? (
                <div key={project.slug} className="col-span-12">
                  <FeaturedProject project={project} />
                </div>
              ) : (
                <div key={project.slug} className="col-span-6 sm:col-span-12">
                  <ProjectCard project={project} />
                </div>
              )
            )}
          </div>
        </Layout>
      </main>
    </>
  );
};

export default Projects;
