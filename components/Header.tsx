import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-8">
      <h1 className="text-5xl font-bold text-white">
        Tone Adjuster
      </h1>
      <p className="text-neutral-400 mt-4 text-xl max-w-2xl mx-auto">
        Refine your message. Select a tone and let our AI perfect your writing.
      </p>
    </header>
  );
};

export default Header;