import type { GetServerSideProps } from 'next';

export const xmlProps =
  (build: () => string): GetServerSideProps =>
  async ({ res }) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate');
    res.write(build());
    res.end();
    return { props: {} };
  };

export const xmlEscape = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
