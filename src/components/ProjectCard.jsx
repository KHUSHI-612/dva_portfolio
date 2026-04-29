import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ title, description, tags, language, langColor, gradientClass, repoUrl, hostedUrl, image }) => {
  const mainLink = repoUrl || hostedUrl || '#';
  
  return (
    <div className="project-card">
      <a 
        href={mainLink} 
        target={mainLink !== '#' ? "_blank" : "_self"} 
        rel="noopener noreferrer" 
        className={`project-thumbnail ${!image ? gradientClass : ''}`}
        style={{ 
          display: 'block', 
          textDecoration: 'none',
          backgroundImage: image ? `url(${image})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="thumbnail-overlay">
          {!image && <span className="thumbnail-title">{title}</span>}
        </div>
      </a>
      
      <div className="project-details">
        <h3 className="project-title">
          <svg className="repo-icon" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1v-1h-8a1 1 0 0 0-1 1Zm0-2v-1h-8a1 1 0 0 0-1 1Zm0-2v-1h-8a1 1 0 0 0-1 1Zm0-2v-1h-8a1 1 0 0 0-1 1Z"></path></svg>
          <a href={mainLink} target={mainLink !== '#' ? "_blank" : "_self"} rel="noopener noreferrer">{title}</a>
        </h3>
        
        <p className="project-desc">{description}</p>
        
        <div className="project-tags">
          {tags.map((tag, i) => (
            <span key={i} className="pill">{tag}</span>
          ))}
        </div>
        
        <div className="project-meta">
          <span className="repo-language-color" style={{ backgroundColor: langColor }}></span>
          <span className="repo-language">{language}</span>
          
          {tags.includes('Tableau') && (
            <>
              <span className="repo-language-color" style={{ backgroundColor: '#e95622', marginLeft: '16px' }}></span>
              <span className="repo-language">Tableau</span>
            </>
          )}

          <div style={{ flex: 1 }}></div>

          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="external-link" style={{ fontSize: '12px', color: '#8b949e', textDecoration: 'none', marginLeft: '12px' }}>
              GitHub ↗
            </a>
          )}
          
          {hostedUrl && (
            <a href={hostedUrl} target="_blank" rel="noopener noreferrer" className="external-link" style={{ fontSize: '12px', color: '#8b949e', textDecoration: 'none', marginLeft: '12px' }}>
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
