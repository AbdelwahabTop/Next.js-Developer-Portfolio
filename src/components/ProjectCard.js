import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { GithubIcon } from "./icons";
import StatusBadge from "./StatusBadge";

const FramerImage = motion.create(Image);

const external = { target: "_blank", rel: "noopener noreferrer" };

const ProjectImage = ({ project, priority }) => {
  const { image, liveUrl, repoUrl } = project;
  if (!image) return null;
  const picture = (
    <FramerImage
      src={image.src}
      alt={image.alt}
      width={1200}
      height={800}
      className="w-full h-auto"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      priority={priority}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
    />
  );
  const href = liveUrl || repoUrl;
  return href ? (
    <Link
      href={href}
      {...external}
      className="w-full cursor-pointer overflow-hidden rounded-lg block"
    >
      {picture}
    </Link>
  ) : (
    <div className="w-full overflow-hidden rounded-lg">{picture}</div>
  );
};

const CaseStudy = ({ caseStudy: { problem, built, impact } }) => (
  <div className="mt-8 grid w-full grid-cols-3 gap-6 border-t border-dark/20 pt-6 dark:border-light/20 lg:grid-cols-1">
    <section>
      <h3 className="mb-2 text-lg font-bold text-primary dark:text-primaryDark">
        Problem
      </h3>
      <p className="font-medium sm:text-sm">{problem}</p>
    </section>
    <section>
      <h3 className="mb-2 text-lg font-bold text-primary dark:text-primaryDark">
        What I built
      </h3>
      <ul className="list-disc pl-5 font-medium sm:text-sm">
        {built.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
    <section>
      <h3 className="mb-2 text-lg font-bold text-primary dark:text-primaryDark">
        Impact
      </h3>
      <ul className="list-disc pl-5 font-medium sm:text-sm">
        {impact.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  </div>
);

export const FeaturedProject = ({ project }) => {
  const {
    title,
    summary,
    tech,
    liveUrl,
    repoUrl,
    status,
    role,
    period,
    caseStudy,
  } = project;
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="w-full flex flex-wrap items-center justify-between relative rounded-br-2xl rounded-3xl 
    border border-solid border-dark bg-light shadow-2xl p-12 dark:bg-dark dark:border-light
    lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4"
    >
      <div
        className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark 
      dark:bg-light rounded-br-3xl xs:-right-2 sm:h-[102%] xs:w-full xs:rounded-[1.5rem]"
      />
      <div className="w-1/2 lg:w-full">
        <ProjectImage project={project} priority />
      </div>
      <div className="w-1/2 flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6">
        <StatusBadge status={status} className="mb-2" />
        {tech?.length > 0 && (
          <span className="text-primary font-medium text-xl dark:text-primaryDark xs:text-base">
            {tech.join(", ")}
          </span>
        )}
        {liveUrl ? (
          <Link
            href={liveUrl}
            {...external}
            className="underline-offset-2 hover:underline"
          >
            <h2 className="my-2 w-full text-left text-4xl font-bold lg:text-3xl xs:text-2xl">
              {title}
            </h2>
          </Link>
        ) : (
          <h2 className="my-2 w-full text-left text-4xl font-bold lg:text-3xl xs:text-2xl">
            {title}
          </h2>
        )}
        {(role || period) && (
          <p className="font-medium text-dark/75 dark:text-light/75 sm:text-sm">
            {[role, period].filter(Boolean).join(" · ")}
          </p>
        )}
        {summary && (
          <p className="my-2 font-medium text-dark dark:text-light sm:text-sm">
            {summary}
          </p>
        )}
        <div className="mt-2 flex items-center">
          {repoUrl && (
            <Link
              href={repoUrl}
              {...external}
              className="w-10"
              aria-label={`${title} on GitHub`}
            >
              <GithubIcon />
            </Link>
          )}
          {liveUrl && (
            <Link
              href={liveUrl}
              {...external}
              className="ml-4 rounded-lg bg-dark text-light p-2 px-6 text-lg font-semibold 
            dark:bg-light dark:text-dark sm:px-4 sm:text-base"
            >
              Visit Project
            </Link>
          )}
        </div>
      </div>
      {caseStudy && <CaseStudy caseStudy={caseStudy} />}
    </motion.article>
  );
};

export const ProjectCard = ({ project }) => {
  const { title, tech, liveUrl, repoUrl, status, summary } = project;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="relative isolate w-full"
    >
      <div
        className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark 
      rounded-br-3xl dark:bg-light md:-right-2 md:w-[101%] xs:h-[102%] xs:rounded-[1.5rem]"
      />
      <article
        className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-solid 
    border-dark bg-light p-6 dark:bg-dark dark:border-light xs:p-4"
      >
        <ProjectImage project={project} />
        <div className="w-full flex flex-col items-start justify-between mt-4">
          <StatusBadge status={status} className="mb-2" />
          {tech?.length > 0 && (
            <span className="text-primary dark:text-primaryDark font-medium text-xl lg:text-lg md:text-base">
              {tech.join(", ")}
            </span>
          )}
          {liveUrl ? (
            <Link
              href={liveUrl}
              {...external}
              className="hover:underline underline-offset-2"
            >
              <h2 className="my-2 w-full text-left text-3xl font-bold lg:text-2xl">
                {title}
              </h2>
            </Link>
          ) : (
            <h2 className="my-2 w-full text-left text-3xl font-bold lg:text-2xl">
              {title}
            </h2>
          )}
          {summary && <p className="mb-2 font-medium sm:text-sm">{summary}</p>}
          <div className="w-full flex items-center justify-between">
            {liveUrl ? (
              <Link
                href={liveUrl}
                {...external}
                className="text-lg font-semibold underline md:text-base"
              >
                Visit
              </Link>
            ) : (
              <span />
            )}
            {repoUrl && (
              <Link
                href={repoUrl}
                {...external}
                className="w-8 md:w-6"
                aria-label={`${title} on GitHub`}
              >
                <GithubIcon />
              </Link>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
};
