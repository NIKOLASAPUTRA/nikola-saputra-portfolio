import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockProjects } from '@/data/mockData';
import { getProjects } from '@/lib/sanityClient';
import { FolderProjectCard } from '@/components/work/FolderProjectCard';
import './HomePage.css';

export function WorkPage() {
  const [projects, setProjects] = useState(mockProjects);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';

  useEffect(() => {
    let isMounted = true;
    getProjects()
      .then((data) => {
        if (isMounted) {
          if (data && data.length > 0) {
            const dummySlugs = new Set([
              'kelurahan-cantik',
              'project-kelurahan-cantik',
              'project-umkm-lakessi',
              'umkm-lakessi',
              'sitangkas',
              'project-sitangkas',
              'perdosfit',
              'project-perdosfit',
              'test-project',
              'dummy',
            ]);
            const clean = data.filter((p) => !dummySlugs.has((p.slug || p.id || '').toLowerCase()));
            setProjects(clean.length > 0 ? clean : mockProjects);
          }
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ui-ux', label: 'UI/UX Design' },
    { id: 'web', label: 'Web Projects' },
    { id: 'graphic-design', label: 'Graphic Design' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <span className="section-label">Selected Works</span>
          <h1 className="section-title" style={{ fontSize: 'var(--text-h1)', marginBottom: '1.25rem' }}>
            Work & Case Studies
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--muted)' }}>
            A collection of design systems, web development projects, and visual identities crafted with care and functional clarity.
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '3rem',
          }}
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat.id)}
                className="btn btn-sm btn-pill"
                style={{
                  backgroundColor: isActive ? 'var(--inverse)' : 'var(--surface)',
                  color: isActive ? 'var(--inverse-text)' : 'var(--text)',
                  borderColor: isActive ? 'var(--inverse)' : 'var(--line)',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Glassmorphism Folder Card Gallery Grid / Loading State */}
        {isLoading ? (
          <div
            style={{
              padding: '3.5rem 2rem',
              textAlign: 'center',
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: '16px',
              margin: '2rem 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.85rem',
            }}
            role="status"
            aria-live="polite"
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                border: '3px solid var(--line)',
                borderTopColor: 'var(--text)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
              }}
              aria-hidden="true"
            />
            <strong style={{ fontSize: '1rem', color: 'var(--text)' }}>
              Memuat data proyek...
            </strong>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
              Mengambil data proyek terbaru dari basis data Sanity.
            </p>
          </div>
        ) : (
          <div className="folder-gallery-grid">
            {filteredProjects.map((project, index) => (
              <FolderProjectCard
                key={project._id || project.id || project.slug || index}
                project={project}
                index={index}
                priority={index < 3}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
