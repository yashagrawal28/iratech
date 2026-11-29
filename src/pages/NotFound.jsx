import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import { Home as HomeIcon } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="py-24 md:py-36 text-center">
      <SEO title="404 — Page Not Found" />
      <Container size="narrow">
        <span className="text-sm font-bold uppercase tracking-widest text-ira-gold">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-ira-charcoal mt-3 mb-4">
          Page Not Found
        </h1>
        <p className="text-base text-ira-grey-warm max-w-md mx-auto mb-8">
          The requested architecture or page URL does not exist or has been relocated.
        </p>
        <Button to="/" variant="primary" size="md" icon={HomeIcon}>
          Return to Home
        </Button>
      </Container>
    </div>
  );
}

