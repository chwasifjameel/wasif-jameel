import Seo from '../components/seo';
import { ButtonLink, Container } from '../components/ui';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found | Wasif Jameel"
        description="This page doesn't exist."
        path="/404"
        noindex
      />
      <Container className="py-24 text-center">
        <h1 className="font-display text-5xl font-normal">
          This page doesn&apos;t exist (yet).
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/ventures" variant="secondary">
            Ventures
          </ButtonLink>
          <ButtonLink href="/writing" variant="secondary">
            Writing
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
