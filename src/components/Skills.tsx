import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import SkillTreeFallback from './SkillTreeFallback';

const SkillTree3D = lazy(() => import('./SkillTree3D'));

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  );
  const [shouldLoadTree, setShouldLoadTree] = useState(false);
  const visualizationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener('change', updateIsMobile);
    return () => mediaQuery.removeEventListener('change', updateIsMobile);
  }, []);

  useEffect(() => {
    const element = visualizationRef.current;
    if (isMobile || shouldLoadTree || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadTree(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [isMobile, shouldLoadTree]);

  const filteredCategories =
    activeTab === 'All'
      ? skillCategories
      : skillCategories.filter((cat) => cat.name === activeTab);

  return (
    <section id="skills" className="section-padding border-b border-[#BA2F2F] dark:border-neutral-800">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <span className="section-eyebrow">INDEX 01 / ARSENAL</span>
          <h2 className="section-title mb-4">Technical Skills</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and development tooling applied across machine learning workflows and production systems.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap gap-2 mb-8 sm:mb-12 border-b border-[#BA2F2F]/20 dark:border-neutral-800 pb-4 sm:pb-6">
          {['All', ...skillCategories.map((c) => c.name)].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-[10px] sm:px-4 sm:py-2 sm:text-xs font-semibold uppercase tracking-[0.16em] rounded-full transition-all ${
                activeTab === tab
                  ? 'bg-[#BA2F2F] text-[#FEFDFD] dark:bg-white dark:text-black border border-[#BA2F2F] dark:border-white'
                  : 'bg-transparent text-[#040101]/80 dark:text-neutral-400 border border-[#BA2F2F]/35 dark:border-neutral-800 hover:border-[#BA2F2F] hover:text-[#BA2F2F] dark:hover:border-neutral-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div ref={visualizationRef}>
          {isMobile ? (
            <SkillTreeFallback categories={filteredCategories} />
          ) : shouldLoadTree ? (
            <Suspense
              fallback={
                <div className="skill-tree-loading" role="status">
                  Preparing interactive skill tree...
                </div>
              }
            >
              <SkillTree3D categories={filteredCategories} />
            </Suspense>
          ) : (
            <div className="skill-tree-loading">Interactive skill tree</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
