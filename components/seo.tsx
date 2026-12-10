import Head from 'next/head';
import { absoluteUrl, SITE_URL } from '../content/site';

type Props = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  canonical?: string;
  jsonLd?: object[];
  noindex?: boolean;
  publishedTime?: string;
};

export const OG_IMAGE = `${SITE_URL}/og-default.png`;

export default function Seo({
  title,
  description,
  path,
  type = 'website',
  canonical,
  jsonLd = [],
  noindex,
  publishedTime,
}: Props) {
  const url = absoluteUrl(path);
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical ?? url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Wasif Jameel" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </Head>
  );
}
