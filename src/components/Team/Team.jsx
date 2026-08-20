import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { teamImages } from '../../mock/data';
import './Team.css';

const Team = () => {
  const { t } = useLanguage();

  return (
    <section className="team-section container">
      <div className="section-title">
        <h2>{t.team.title}</h2>
        <p>{t.team.desc}</p>
      </div>
      
      <div className="team-grid">
        {t.team.members.map((member, idx) => (
          <div key={idx} className="team-card">
            <div className="team-card-header">
              <div className="avatar">
                {teamImages[idx] && <img src={teamImages[idx]} alt={member.name} />}
              </div>
              <div className="info">
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
              <div className="linkedin-icon">in</div>
            </div>
            <hr />
            <p className="experience">{member.exp}</p>
          </div>
        ))}
      </div>
      <div className="team-footer">
        <button className="btn-primary">{t.team.seeAll}</button>
      </div>
    </section>
  );
};

export default Team;
