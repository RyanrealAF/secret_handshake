import React, { useState } from 'react';
import { Section, ContentPart } from '../types';

interface ModuleSectionProps {
  section: Section;
}

const ModuleSection: React.FC<ModuleSectionProps> = ({ section }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  const renderContentPart = (part: ContentPart, index: number) => {
    switch (part.type) {
      case 'heading':
        if (part.level === 3) {
          return (
            <h3 key={index} className="text-xl md:text-2xl font-semibold text-stone-200 mt-6 mb-3">
              {part.text}
            </h3>
          );
        }
        if (part.level === 4) {
          return (
            <h4 key={index} className="text-lg md:text-xl font-semibold text-stone-300 mt-4 mb-2">
              {part.text}
            </h4>
          );
        }
        return null; // Should not happen with current levels
      case 'paragraph':
        return (
          <p key={index} className="mb-4 text-base leading-relaxed text-stone-300">
            {part.text}
          </p>
        );
      case 'list':
        return (
          <ul key={index} className="list-disc list-inside mb-4 text-base text-stone-300 space-y-1">
            {part.items?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <section id={section.id} className="bg-neutral-900 rounded-lg shadow-md p-6 border border-neutral-700 scroll-mt-20">
      <button
        className="flex justify-between items-center w-full focus:outline-none py-2"
        onClick={toggleOpen}
        aria-expanded={isOpen}
        aria-controls={`content-${section.id}`}
      >
        <h3 className="text-xl md:text-2xl font-semibold text-stone-200">
          {section.title}
        </h3>
        <svg
          className={`w-6 h-6 text-amber-600 transform transition-transform duration-300 ${
            isOpen ? 'rotate-90' : 'rotate-0'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>

      <div
        id={`content-${section.id}`}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!isOpen}
      >
        {section.content.map(renderContentPart)}
      </div>
    </section>
  );
};

export default ModuleSection;