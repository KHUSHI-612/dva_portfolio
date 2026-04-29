import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="avatar-container">
        <img src="https://github.com/KHUSHI-612.png" alt="KHUSHI-612" className="profile-avatar" />
      </div>
      
      <div className="profile-names">
        <h1 className="vcard-fullname">Khushi</h1>
        <h2 className="vcard-username">@KHUSHI-612</h2>
      </div>

      <div className="profile-bio">
        Results-driven Data Analyst and AI Engineer skilled in Python, SQL, Tableau, and LLM Integration, with experience building end-to-end analytics pipelines and transforming data into actionable insights.
      </div>

      <button className="btn btn-block follow-btn">Follow / Contact</button>

      <ul className="vcard-details">
        <li className="vcard-detail">
          <svg className="octicon" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M11.536 3.464a5 5 0 0 1 0 7.072L8 14.07l-3.536-3.535a5 5 0 1 1 7.072-7.072v.001Zm1.06 8.132a6.5 6.5 0 1 0-9.192 0l3.535 3.536a1.5 1.5 0 0 0 2.122 0l3.535-3.536ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"></path></svg>
          <span className="p-label">New Delhi, India</span>
        </li>
        <li className="vcard-detail">
          <svg className="octicon" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 12.251c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V5.809L8.38 9.397a.75.75 0 0 1-.76 0L1.5 5.809v6.442Zm13-8.181v-.32a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25v.32L8 7.88Z"></path></svg>
          <a href="mailto:khushibatra306@gmail.com">khushibatra306@gmail.com</a>
        </li>
        <li className="vcard-detail">
          <svg className="octicon" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M3.983 15.333H.115V5.88h3.868v9.453ZM2.049 4.33A2.246 2.246 0 1 1 2.049-.163a2.246 2.246 0 0 1 0 4.492ZM15.885 15.333h-3.868V10.64c0-1.12-.021-2.559-1.56-2.559-1.56 0-1.799 1.219-1.799 2.476v4.776H4.79V5.88h3.714v1.291h.053c.517-.978 1.78-2.008 3.655-2.008 3.91 0 4.634 2.573 4.634 5.922v4.248Z"></path></svg>
          <a href="https://www.linkedin.com/in/khushi-batra-14a114324/" target="_blank" rel="noopener noreferrer">linkedin.com/in/khushi-batra-14a114324</a>
        </li>
      </ul>

      <div className="skills-section">
        <h2 className="skills-heading">Skills</h2>
        <div className="skills-container">
          <span className="badge">Python</span>
          <span className="badge">SQL</span>
          <span className="badge">Pandas</span>
          <span className="badge">Tableau</span>
          <span className="badge">Machine Learning</span>
          <span className="badge">LLM Integration</span>
          <span className="badge">Data Modeling</span>
          <span className="badge">Probability</span>
          <span className="badge">Statistics</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
