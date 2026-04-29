import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import './MainContent.css';

const projects = [
  {
    title: 'SmartStay Analytics: Unlocking the Albany Airbnb Market',
    description: "A comprehensive toolkit for Airbnb investors and guests in Albany, NY. Features end-to-end analytics pipelines, statistical modeling, and Tableau dashboards to identify 'gold mine' neighborhoods and revenue drivers.",
    tags: ['data-analytics', 'Python', 'Tableau', 'market-analysis', 'ETL'],
    language: 'Python',
    langColor: '#3572A5',
    gradientClass: 'grad-1',
    repoUrl: 'https://github.com/KHUSHI-612/SECTIONA_G5_SmartStay_Analytics',
    hostedUrl: '',
    image: '/projects/smartstay.png'
  },
  {
    title: 'Strategic Customer Retention Analysis',
    description: 'A data-driven analysis of customer retention for an online retail business. Features RFM segmentation, cohort analysis, and return rate optimization based on over 1 million transaction records.',
    tags: ['customer-retention', 'RFM-segmentation', 'retail-analytics', 'Excel'],
    language: 'Excel',
    langColor: '#107c41',
    gradientClass: 'grad-2',
    repoUrl: 'https://github.com/KHUSHI-612/SectionA_Group14_',
    hostedUrl: '',
    image: '/projects/retention.png'
  }
];

const MainContent = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(proj => {
    if (filter === 'All') return true;
    if (filter === 'Python' && (proj.language === 'Python' || proj.language === 'Jupyter Notebook' || proj.tags.includes('Python'))) return true;
    if (filter === 'Tableau' && (proj.language === 'Tableau' || proj.tags.includes('Tableau'))) return true;
    return proj.language === filter;
  });

  return (
    <div className="main-content">
      <div className="tabs-container">
        <nav className="tabs-nav">
          <a href="#" className="tab-item active">
            <svg className="octicon" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1v-1h-8a1 1 0 0 0-1 1Zm0-2v-1h-8a1 1 0 0 0-1 1Zm0-2v-1h-8a1 1 0 0 0-1 1Zm0-2v-1h-8a1 1 0 0 0-1 1Z"></path></svg>
            Repositories
            <span className="tab-count">{projects.length}</span>
          </a>
        </nav>
      </div>

      <div className="filters-section">
        <input type="text" className="search-input" placeholder="Find a repository..." />
        <div className="filter-buttons">
          <button className={`btn filter-btn ${filter === 'All' ? 'active-filter' : ''}`} onClick={() => setFilter('All')}>All</button>
          <button className={`btn filter-btn ${filter === 'Python' ? 'active-filter' : ''}`} onClick={() => setFilter('Python')}>Python</button>
          <button className={`btn filter-btn ${filter === 'Tableau' ? 'active-filter' : ''}`} onClick={() => setFilter('Tableau')}>Tableau</button>
          <button className={`btn filter-btn ${filter === 'Excel' ? 'active-filter' : ''}`} onClick={() => setFilter('Excel')}>Excel</button>
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((proj, i) => (
          <ProjectCard key={i} {...proj} />
        ))}
      </div>
    </div>
  );
};

export default MainContent;
