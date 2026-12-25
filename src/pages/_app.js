import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import PageTransition from "@/components/PageTransition";
import "@/styles/globals.css";
import { MotionConfig } from "framer-motion";
import { Archivo } from "next/font/google";
import Head from "next/head";
import { useRouter } from "next/router";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div
        className={`${archivo.variable} font-sans bg-light text-dark dark:bg-dark dark:text-light w-full min-h-screen`}
      >
        <a href="#main" className="skip-link">Skip to content</a>
        <MotionConfig reducedMotion="user">
          <NavBar />
          <PageTransition pageKey={router.pathname}>
            <Component {...pageProps} />
          </PageTransition>
          <Footer />
        </MotionConfig>
      </div>
    </>
  );
}
