import { Mail } from 'lucide-react';
import { person, photo, profileSocial } from '../data/config';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

/**
 * ProfileCard — Premium glassmorphism card shown in the hero section.
 *
 * Desktop: floats on the right side of the hero split layout.
 * Mobile: appears below the hero text (stacked layout).
 */
export default function ProfileCard() {
  const linkedinHref = profileSocial.linkedin || 'https://www.linkedin.com/in/ankit-singh-754237297';
  const githubHref = profileSocial.github || 'https://github.com/Ankit-Singh-07';
  const emailHref = `mailto:${profileSocial.email || 'ankitsingh751899@gmail.com'}`;

  return (
    <div
      className="profile-card-wrapper"
      style={{ animation: 'cardIn 0.7s ease 0.4s both' }}
      aria-label="Profile card for Ankit Singh"
    >
      {/* ── OUTER GLASS CARD ── */}
      <div className="profile-card group">

        {/* Subtle animated top border glow */}
        <div className="profile-card-glow" aria-hidden="true" />

        {/* ── PHOTO ── */}
        <div className="profile-photo-ring">
          <div className="profile-photo-inner animate-float">
            {photo.url ? (
              <img
                src={photo.url}
                alt={photo.alt}
                className="profile-photo-img"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            ) : (
              /* Polished initials fallback */
              <div className="profile-photo-fallback" aria-label="Initials avatar for Ankit Singh">
                <span className="profile-photo-initials">AS</span>
              </div>
            )}
          </div>
        </div>

        {/* ── ONLINE INDICATOR ── */}
        <div className="profile-status" role="status" aria-label="Available for opportunities">
          <span className="profile-status-dot animate-pulse-slow" aria-hidden="true" />
          <span className="profile-status-text">Available</span>
        </div>

        {/* ── NAME ── */}
        <h2 className="profile-name">{person.name}</h2>

        {/* ── ROLE ── */}
        <p className="profile-role">{person.title}</p>

        {/* ── BADGES ── */}
        <div className="profile-badges" aria-label="Professional badges">
          <span className="profile-badge profile-badge-blue">Full Stack</span>
          <span className="profile-badge profile-badge-purple">B.Tech CSE</span>
        </div>

        {/* ── DIVIDER ── */}
        <div className="profile-divider" aria-hidden="true" />

        {/* ── SOCIAL ICONS ── */}
        <div
          className="profile-socials"
          role="list"
          aria-label="Social links"
        >
          {/* LinkedIn */}
          <a
            href={linkedinHref}
            className="profile-social-btn"
            aria-label="Open Ankit Singh's LinkedIn"
            role="listitem"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>

          {/* GitHub */}
          <a
            href={githubHref}
            className="profile-social-btn"
            aria-label="Open Ankit Singh's GitHub"
            role="listitem"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <GithubIcon size={18} />
          </a>

          {/* Email */}
          <a
            href={emailHref}
            className="profile-social-btn"
            aria-label="Email Ankit Singh"
            role="listitem"
            title={`Email: ${profileSocial.email || 'ankitsingh751899@gmail.com'}`}
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}
