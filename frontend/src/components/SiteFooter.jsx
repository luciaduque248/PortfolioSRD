import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/mock';

const SiteFooter = () => (
  <footer className="site-footer">
    <div>
      <strong>{personalInfo.name}</strong>
      <span>Frontend Developer · Web + Mobile · UX/UI · Software</span>
    </div>
    <span>© {new Date().getFullYear()}</span>
    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
      Connect <ArrowUpRight aria-hidden="true" />
    </a>
  </footer>
);

export default SiteFooter;
