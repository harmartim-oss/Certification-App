/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { GamificationState } from '../../hooks/useGamification';
import { TrophyIcon } from '../icons';

interface AchievementsProps {
  gamificationState: GamificationState;
}

const Achievements: React.FC<AchievementsProps> = ({ gamificationState }) => {
  const allAchievements = [
    { id: 'module_module1_completed', title: 'Module 1 Complete', description: 'Finish the first module.' },
    { id: 'module_module1_high_score', title: 'Module 1 High Score', description: 'Score 90% or higher on the Module 1 quiz.' },
    { id: 'module_module2_completed', title: 'Module 2 Complete', description: 'Finish the second module.' },
    { id: 'module_module2_high_score', title: 'Module 2 High Score', description: 'Score 90% or higher on the Module 2 quiz.' },
    { id: 'module_module3_completed', title: 'Module 3 Complete', description: 'Finish the third module.' },
    { id: 'module_module3_high_score', title: 'Module 3 High Score', description: 'Score 90% or higher on the Module 3 quiz.' },
    { id: 'module_module4_completed', title: 'Module 4 Complete', description: 'Finish the fourth module.' },
    { id: 'module_module4_high_score', title: 'Module 4 High Score', description: 'Score 90% or higher on the Module 4 quiz.' },
    { id: 'assessment_passed', title: 'Assessment Passed', description: 'Successfully pass the final assessment.' },
  ];

  return (
    <div className="achievements-container">
      <h3 className="text-xl font-semibold mb-4">Achievements</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allAchievements.map(ach => (
          <div key={ach.id} className={`achievement-card ${gamificationState.achievements.includes(ach.id) ? 'unlocked' : ''}`}>
            <div className="achievement-icon">
              <TrophyIcon className="w-8 h-8" />
            </div>
            <div className="achievement-details">
              <h4 className="font-semibold">{ach.title}</h4>
              <p className="text-sm text-text-secondary">{ach.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
