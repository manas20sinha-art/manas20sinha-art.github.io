/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useCallback, useEffect, type ReactNode } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Mail } from 'lucide-react';
import { TryHackMeIcon } from './components/TryHackMeIcon';

const CONTACT_EMAIL = 'manas20sinha@gmail.com';
const CONTACT_EMAIL_DISPLAY = 'manas20sinha[at]gmail[dot]com';

interface ContactItem {
  id: string;
  label: string;
  displayValue: string;
  copyValue: string;
  copyLabel: string;
  toastText: string;
  href?: string;
  icon: ReactNode;
}

const CONTACTS: ContactItem[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: CONTACT_EMAIL_DISPLAY,
    copyValue: CONTACT_EMAIL,
    copyLabel: 'Copy Email',
    toastText: 'Email copied to clipboard!',
    icon: <Mail className="contact-icon-svg" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'manas20sinha-art',
    copyValue: 'manas20sinha-art',
    copyLabel: 'Copy Username',
    toastText: 'GitHub username copied!',
    href: 'https://github.com/manas20sinha-art',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="contact-icon-svg"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'manas-sinha-b0ttlecap',
    copyValue: 'manas-sinha-b0ttlecap',
    copyLabel: 'Copy Username',
    toastText: 'LinkedIn username copied!',
    href: 'https://www.linkedin.com/in/manas-sinha-b0ttlecap',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="contact-icon-svg"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: 'tryhackme',
    label: 'TryHackMe',
    displayValue: 'b0ttlecap',
    copyValue: 'b0ttlecap',
    copyLabel: 'Copy Username',
    toastText: 'TryHackMe username copied!',
    href: 'https://tryhackme.com/p/b0ttlecap',
    icon: <TryHackMeIcon className="contact-icon-svg" />,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    displayValue: 'b0ttlecap',
    copyValue: 'b0ttlecap',
    copyLabel: 'Copy Username',
    toastText: 'LeetCode username copied!',
    href: 'https://leetcode.com/u/oF7Q8FjR7k/',
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="contact-icon-svg"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
];

interface ProjectCardItem {
  id: string;
  title: string;
  gifFile: string;
  previewSrc?: string;
  repoUrl?: string;
  badge: string;
  badgeAccent: string;
  description: string;
  status: string;
}

const PROJECTS: ProjectCardItem[] = [
  {
    id: 'packet-lens',
    title: 'Packet-Lens',
    gifFile: 'packet-lens.gif',
    previewSrc: '/assets/aistudio/packet-lens_0a231b7c.mp4',
    repoUrl: 'https://github.com/manas20sinha-art/Packet-Lens',
    badge: 'Network Security',
    badgeAccent: 'CLI Tool',
    description:
      'A packet visualizing tool designed to make parsing through packets effortless at a glance. [Desktop version in development]',
    status: 'In Development',
  },
  {
    id: 'password-manager',
    title: 'Password Manager',
    gifFile: 'password-manager.gif',
    repoUrl: 'https://github.com/manas20sinha-art/Simple-password-generator',
    badge: 'Cryptography',
    badgeAccent: 'Utility',
    description:
      'A simple password generator and manager to store and generate passkeys easily and safely.',
    status: 'In Development',
  },
  {
    id: 'file-hash-entropy-checker',
    title: 'File Hash & Entropy Checker',
    gifFile: 'file-hash-entropy-checker.gif',
    badge: 'Rust',
    badgeAccent: 'CLI Tool',
    description:
      'A command-line utility in Rust to compute file hashes and measure Shannon entropy, helping identify packed, encrypted, or anomalous files during security analysis.',
    status: 'In Development',
  },
  {
    id: 'protocol-frame-decoder',
    title: 'Protocol Frame Decoder',
    gifFile: 'protocol-frame-decoder.gif',
    badge: 'Tool Dev',
    badgeAccent: 'Web App',
    description:
      'Interactive web application for inspecting and visually decoding custom binary network payloads and legacy frames.',
    status: 'In Development',
  },
  {
    id: 'topology-visualizer',
    title: 'Topology Visualizer',
    gifFile: 'topology-visualizer.gif',
    badge: 'Network Security',
    badgeAccent: 'Graphing',
    description:
      'Web application for rendering complex network node graphs and analyzing active routing paths in real-time.',
    status: 'Planned',
  },
  {
    id: 'log-payload-extractor',
    title: 'Log Payload Extractor',
    gifFile: 'log-payload-extractor.gif',
    badge: 'Python',
    badgeAccent: 'Forensics',
    description:
      'Python utility for automated payload extraction, decoding, and filtering from large Wireshark PCAP captures.',
    status: 'Planned',
  },
];

interface CertificateCardItem {
  id: string;
  title: string;
  badge: string;
  badgeAccent: string;
  description: string;
  status: string;
  href?: string;
}

const CERTIFICATES: CertificateCardItem[] = [
  {
    id: 'tryhackme-practice',
    title: 'TryHackMe',
    badge: 'Hands-On',
    badgeAccent: 'Security',
    description:
      'Hands-on practice across OSINT, networking, Linux, cryptography, security fundamentals, and introductory offensive and defensive security.',
    status: 'Active',
    href: 'https://tryhackme.com/p/b0ttlecap',
  },
  {
    id: 'byu-ctf-2026',
    title: 'BYU CTF 2026',
    badge: 'CTF',
    badgeAccent: '15th Place',
    description:
      'Placed 15th in BYU CTF 2026, solving offensive security, networking, and cryptography challenges.',
    status: 'Jun 2026',
  },
  {
    id: 'secleaf-q4-ctf-2026',
    title: 'SecLeaf Q4 CTF 2026',
    badge: 'CTF',
    badgeAccent: 'Participant',
    description:
      'Participated in SecLeaf Q4 CTF 2026 alongside ongoing offensive and defensive security training.',
    status: 'Nov 2026',
  },
  {
    id: 'cisco-networking',
    title: 'Cisco Networking Course',
    badge: 'Networking',
    badgeAccent: 'Coursework',
    description:
      'Coursework covering core networking fundamentals, protocols, and packet analysis with Wireshark and tcpdump.',
    status: 'In Progress',
  },
  {
    id: 'portswigger-academy',
    title: 'PortSwigger Web Security Academy',
    badge: 'Web Exploitation',
    badgeAccent: 'Training',
    description:
      'Hands-on labs and study covering web exploitation fundamentals and application security testing.',
    status: 'In Progress',
  },
  {
    id: 'ctf-full-clear-sep-2026',
    title: 'CTF Full Clear',
    badge: 'CTF',
    badgeAccent: 'Completed',
    description:
      'Solved all challenges in a competitive CTF event in September 2026.',
    status: 'Sep 2026',
  },
];

function CertificateCard({ certificate }: { certificate: CertificateCardItem }) {
  const content = (
    <>
      <div>
        <div className="card-header">
          <span className="badge">{certificate.badge}</span>
          <span className="badge badge-accent">{certificate.badgeAccent}</span>
        </div>
        <h3 className="card-title">{certificate.title}</h3>
        <p className="card-desc">{certificate.description}</p>
      </div>
      <div className="card-footer">
        {certificate.href && (
          <span className="repo-link-hint">
            Profile <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        )}
        <span className="status-tag">{certificate.status}</span>
      </div>
    </>
  );

  if (certificate.href) {
    return (
      <a
        href={certificate.href}
        target="_blank"
        rel="noopener noreferrer"
        className="cert-card cert-card--linked"
        aria-label={`${certificate.title} profile`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className="cert-card" tabIndex={0}>
      {content}
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectCardItem }) {
  const mediaSrc = project.previewSrc ?? `/media/${project.gifFile}`;
  const isVideo = /\.(mp4|webm|ogg)$/i.test(mediaSrc);
  const [mediaStatus, setMediaStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');

  const cardContent = (
    <>
      {mediaStatus !== 'missing' &&
        (isVideo ? (
          <video
            src={mediaSrc}
            className="project-gif"
            autoPlay
            loop
            muted
            playsInline
            aria-label={`${project.title} preview`}
            onLoadedData={() => setMediaStatus('loaded')}
            onError={() => setMediaStatus('missing')}
          />
        ) : (
          <img
            src={mediaSrc}
            alt={`${project.title} preview`}
            className="project-gif"
            onLoad={() => setMediaStatus('loaded')}
            onError={() => setMediaStatus('missing')}
          />
        ))}

      {mediaStatus === 'missing' && (
        <div className="project-gif-placeholder" aria-hidden="true">
          <span className="project-gif-placeholder-title">{project.title}</span>
          <span className="project-gif-placeholder-path">
            media/{project.gifFile}
          </span>
        </div>
      )}

      <div className="card-overlay">
        <div>
          <div className="card-header">
            <span className="badge">{project.badge}</span>
            <span className="badge badge-accent">{project.badgeAccent}</span>
          </div>
          <h3 className="card-title">{project.title}</h3>
          <p className="card-desc">{project.description}</p>
        </div>
        <div className="card-footer">
          {project.repoUrl && (
            <span className="repo-link-hint">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          )}
          <span className="status-tag">{project.status}</span>
        </div>
      </div>
    </>
  );

  if (project.repoUrl) {
    return (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card project-card--linked"
        aria-label={`${project.title} on GitHub`}
      >
        {cardContent}
      </a>
    );
  }

  return (
    <div className="project-card" tabIndex={0}>
      {cardContent}
    </div>
  );
}

export default function App() {
  const [toastMessage, setToastMessage] = useState('Email copied to clipboard!');
  const [toastVisible, setToastVisible] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [showMoreCertificates, setShowMoreCertificates] = useState(false);
  const timerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(false);

    window.requestAnimationFrame(() => {
      setToastVisible(true);
    });

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2500);
  }, []);

  const markCopied = useCallback((id: string) => {
    setCopiedId(id);
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
    copiedTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const fallbackCopyText = useCallback(
    (item: ContactItem) => {
      const tempInput = document.createElement('textarea');
      tempInput.value = item.copyValue;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.top = '-9999px';
      tempInput.style.left = '-9999px';
      document.body.appendChild(tempInput);
      tempInput.focus();
      tempInput.select();

      try {
        const wasCopied = document.execCommand('copy');
        if (wasCopied) {
          markCopied(item.id);
          showToast(item.toastText);
        } else {
          showToast(`Unable to copy ${item.label.toLowerCase()}. Please copy it manually.`);
        }
      } catch {
        showToast(`Unable to copy ${item.label.toLowerCase()}. Please copy it manually.`);
      } finally {
        document.body.removeChild(tempInput);
      }
    },
    [markCopied, showToast]
  );

  const handleCopyContact = useCallback(
    async (item: ContactItem) => {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(item.copyValue);
          markCopied(item.id);
          showToast(item.toastText);
          return;
        } catch {
          fallbackCopyText(item);
          return;
        }
      }

      fallbackCopyText(item);
    },
    [fallbackCopyText, markCopied, showToast]
  );

  return (
    <>
      <div className="tabs">
        <a href="#intro">About</a>
        <a href="#projects">Projects</a>
        <a href="#certificates">Certificates</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="content-wrapper">
        <div id="header">
          <h1 id="JTitle">Tool Developer | Network Security Student</h1>
        </div>
        <div id="intro">
          <p>
            <span className="name-underline">Manas Sinha</span> here, a
            cybersecurity student whose area of expertise lies in network
            security. I build tools that make parsing through complex network
            files a lot easier. I enjoy developing games and fun little projects
            that find their place in niche communities.
          </p>
        </div>

        <div className="skills-line" aria-label="Technical skills">
          <span
            className="skill-box skill-box--languages"
            title="Coding Languages"
            aria-label="Coding languages: Python, Rust, Bash, DSA in C/C++ and Qt"
          >
            Python, Rust, Bash, DSA in C/C++ &amp; Qt
          </span>
          <span
            className="skill-box skill-box--security"
            title="Cybersecurity & Networking"
            aria-label="Cybersecurity and networking skills: Linux, Networking (Wireshark/tcpdump), Cryptography (OpenSSL/John), OSINT, WebExploit"
          >
            Linux, Networking (
            <span className="tool-underline tool-underline--wireshark">Wireshark</span>/
            <span className="tool-underline tool-underline--tcpdump">tcpdump</span>
            ), Cryptography (
            <span className="tool-underline tool-underline--openssl">OpenSSL</span>/
            <span className="tool-underline tool-underline--john">John</span>
            ), OSINT, WebExploit
          </span>
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="projects-section">
        <h2 className="section-title">Projects</h2>
        <div className="row-with-arrow">
          <div className="projects-grid">
            {(showMoreProjects ? PROJECTS : PROJECTS.slice(0, 3)).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <button
            type="button"
            className={`section-arrow-btn${showMoreProjects ? ' section-arrow-btn--expanded' : ''}`}
            onClick={() => setShowMoreProjects((prev) => !prev)}
            aria-expanded={showMoreProjects}
            aria-label={showMoreProjects ? 'Show fewer projects' : 'Show more projects'}
            title={showMoreProjects ? 'Show fewer projects' : 'More projects'}
          >
            {showMoreProjects ? (
              <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Certificates Section */}
      <div id="certificates" className="projects-section">
        <h2 className="section-title">Certificates</h2>
        <div className="row-with-arrow">
          <div className="projects-grid">
            {(showMoreCertificates ? CERTIFICATES : CERTIFICATES.slice(0, 3)).map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
          <button
            type="button"
            className={`section-arrow-btn${showMoreCertificates ? ' section-arrow-btn--expanded' : ''}`}
            onClick={() => setShowMoreCertificates((prev) => !prev)}
            aria-expanded={showMoreCertificates}
            aria-label={showMoreCertificates ? 'Show fewer certificates' : 'Show more certificates'}
            title={showMoreCertificates ? 'Show fewer certificates' : 'More certificates'}
          >
            {showMoreCertificates ? (
              <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Left-Aligned Unboxed Contact Section */}
      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="contact-section-title">Contact</h2>

        <div className="contact-layout">
          <div className="contact-list">
            {CONTACTS.map((item) => {
              const isCopied = copiedId === item.id;
              const infoContent = (
                <>
                  <span className="contact-icon-wrap">{item.icon}</span>
                  <span className="contact-text">
                    <span className="contact-label">{item.label}</span>
                    <span className="contact-value">
                      <span>{item.displayValue}</span>
                      {item.href && (
                        <ArrowUpRight className="contact-ext-icon" aria-hidden="true" />
                      )}
                    </span>
                  </span>
                </>
              );

              return (
                <div key={item.id} className="contact-row">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item-main"
                      aria-label={`${item.label}: ${item.displayValue} (opens in a new tab)`}
                    >
                      {infoContent}
                    </a>
                  ) : (
                    <div className="contact-item-main" id={item.id}>
                      {infoContent}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyContact(item)}
                    className={`contact-copy-btn${isCopied ? ' contact-copy-btn--copied' : ''}`}
                    title={isCopied ? 'Copied!' : item.copyLabel}
                    aria-label={`${item.copyLabel} for ${item.label}`}
                  >
                    {isCopied ? (
                      <Check className="contact-copy-icon" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy className="contact-copy-icon" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <aside className="alias-note" aria-label="Alias note">
            <div className="alias-bubble alias-bubble--avatar">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-08-30_at_14.28.49_1f5fd72b.jpeg"
                alt="b0ttlecap profile sketch"
                className="alias-avatar"
                referrerPolicy="no-referrer"
              />
              <svg
                className="alias-bubble-tail"
                viewBox="0 0 30 24"
                width="30"
                height="24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 24 H10 C14 24 17 22.6 19.2 20.5 C21.8 22.6 25.2 23.6 29.5 23.2 C23.5 20.2 20.2 14.5 20 5 V0 H14 V14 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="alias-bubble alias-bubble--text">
              <p className="alias-text">
                <span className="alias-handle">b0ttlecap</span> is an alias I use
                <br />
                with this profile picture.
              </p>
              <svg
                className="alias-bubble-tail"
                viewBox="0 0 30 24"
                width="30"
                height="24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 24 H10 C14 24 17 22.6 19.2 20.5 C21.8 22.6 25.2 23.6 29.5 23.2 C23.5 20.2 20.2 14.5 20 5 V0 H14 V14 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </aside>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="footer">
        <hr className="footer-divider" />
        <p className="footer-name">Manas Sinha</p>
        <p className="footer-role">Tool Developer · Network Security Student</p>
        <p className="footer-copyright">&copy; 2026 Manas Sinha</p>
      </footer>

      <div
        id="toast"
        className={`toast${toastVisible ? ' show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}
