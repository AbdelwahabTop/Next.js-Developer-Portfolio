import Link from "next/link";
import React from "react";
import Layout from "./Layout";
import { profile } from "@/data/profile";

const linkFor = (icon) => profile.links.find((link) => link.icon === icon)?.href;

const Footer = () => {
  return (
    <footer
      className="w-full border-t-2 border-solid border-dark font-medium text-lg 
    dark:text-light dark:border-light sm:text-base"
    >
      <Layout className="py-8 flex items-center justify-between lg:flex-col lg:py-6">
        <span>Built with Next.js · &copy; {new Date().getFullYear()} Abdelwahab Amged</span>
        <Link
          href={linkFor("linkedin")}
          className="underline underline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Say Hello
        </Link>
      </Layout>
    </footer>
  );
};

export default Footer;
