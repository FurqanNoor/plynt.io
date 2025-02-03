// components/Footer.tsx
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-900 text-center py-4">
      <p className="text-sm text-neutral-300">
        &copy; {new Date().getFullYear()} Plynt.io All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
