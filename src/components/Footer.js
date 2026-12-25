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
      <Layout className="py-8 flex items-center justify-between lg:flex-col lg:gap-2 lg:py-6 lg:text-center">
        <span>&copy; {new Date().getFullYear()} Abdelwahab Amged</span>
        <div className="flex gap-6">
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              className="underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              CV
            </a>
          )}
          <Link
            href={linkFor("linkedin")}
            className="underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Say Hello
          </Link>
        </div>
      </Layout>
    </footer>
  );
};

export default Footer;
