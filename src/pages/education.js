import Certification from "@/components/Certification";
import Education from "@/components/Education";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";

export default function EducationPage() {
  return (
    <>
      <PageHead page="education" />
      <main id="main" className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <Certification />
          <Education />
        </Layout>
      </main>
    </>
  );
}
