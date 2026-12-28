import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import './FolderProjectCard.css';

/**
 * FolderProjectCard Component
 * Faithfully matches reference image:
 * - Digital folder card with blue-slate backplate
 * - Project artwork in 1:1 (square) ratio, peeking out above the folder top
 * - Front frosted-glass flap with authentic tab notch and "Archive" label
 * - Smooth 3D open flap interaction on hover while 1:1 image glides up
 */
export function FolderProjectCard({ project, index = 0, priority = false }) {
  if (!project) return null;

  const cover = project.coverImage || project.cover_image;
  const projectSlug = project.slug || project.id;
  const clipId = `folder-flap-clip-${project.id || projectSlug || index}`;

  // Normalized folder flap path (0 to 1 objectBoundingBox)
  const flapPathD = `
    M 0 0.32
    C 0 0.295, 0.015 0.28, 0.04 0.28
    L 0.38 0.28
    C 0.41 0.28, 0.43 0.30, 0.45 0.34
    C 0.47 0.38, 0.49 0.44, 0.53 0.44
    L 0.96 0.44
    C 0.985 0.44, 1 0.46, 1 0.485
    L 1 0.94
    C 1 0.975, 0.98 1, 0.945 1
    L 0.055 1
    C 0.02 1, 0 0.975, 0 0.94
    Z
  `;

  return (
    <article className="folder-card-item">
      {/* Self-contained SVG ClipPath */}
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={flapPathD} />
          </clipPath>
        </defs>
      </svg>

      <Link
        to={`/work/${projectSlug}`}
        className="folder-card-link"
        aria-label={`View project details for ${project.title}`}
      >
        {/* The 3D Digital Folder Card */}
        <div className="folder-card-stage">
          {/* Layer 1: Folder Backplate (Soft slate blue folder back) */}
          <div className="folder-backplate" />

          {/* Layer 2: 1:1 Square Artwork (Sticking out above folder back) */}
          <div className="folder-thumbnail-sheet">
            {cover ? (
              <img
                src={cover}
                alt={project.title}
                loading={priority || index < 3 ? 'eager' : 'lazy'}
                decoding="async"
                className="folder-thumbnail-img"
              />
            ) : (
              <div className="folder-placeholder">
                <Sparkles size={24} className="folder-placeholder-icon" />
                <span className="folder-placeholder-text">
                  {project.categoryLabel || project.category || 'Project'}
                </span>
              </div>
            )}
          </div>

          {/* Layer 3: Front Frosted Glass Flap with Tab */}
          <div
            className="folder-front-flap"
            style={{ clipPath: `url(#${clipId})` }}
          >
            {/* "Archive" label at bottom-left */}
            <span className="folder-archive-text">Archive</span>
          </div>

          {/* Layer 4: Glass Border Stroke Highlight */}
          <svg
            className="folder-flap-stroke"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={flapPathD}
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Project Information Below the Folder */}
        <div className="folder-card-info">
          <h3 className="folder-card-name">{project.title}</h3>
          <span className="folder-card-year">{project.year || 2025}</span>
        </div>
      </Link>
    </article>
  );
}

export default FolderProjectCard;
