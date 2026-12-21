import Head from "next/head";
import { profile } from "@/data/profile";

// Renders <title>, description and Open Graph tags from profile.meta[page].
const PageHead = ({ page }) => {
  const { title, description, ogImage } = profile.meta[page];
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {ogImage && <meta property="og:image" content={ogImage} />}
    </Head>
  );
};

export default PageHead;
