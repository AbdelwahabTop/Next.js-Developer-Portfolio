import Achievements from "@/components/Achievements";
import Experience from "@/components/Experience";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import Recommendations from "@/components/Recommendations";
import Skills from "@/components/Skills";

export default function ExperiencePage() {
  return (
    <>
      <PageHead page="experience" />
      <main id="main" className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <Experience />
          <Recommendations />
          <Achievements />
          <Skills />
        </Layout>
      </main>
    </>
  );
}
