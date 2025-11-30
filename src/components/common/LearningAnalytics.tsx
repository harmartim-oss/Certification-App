/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { GamificationState } from '../../hooks/useGamification';

interface AnalyticsData {
  totalStudyTime: number;
  sessionsCompleted: number;
  averageSessionLength: number;
  strongestAreas: string[];
  improvementAreas: string[];
  learningVelocity: number;
  retentionRate: number;
  engagementScore: number;
  streakData: { date: string; active: boolean }[];
  moduleProgress: { moduleId: string; completion: number; score: number }[];
  timeDistribution: { module: string; time: number }[];
  weeklyProgress: { week: string; points: number; time: number }[];
}

interface LearningAnalyticsProps {
  userId: string;
  currentUser: any;
  gamificationState: GamificationState;
  progress: any;
}

const LearningAnalytics: React.FC<LearningAnalyticsProps> = ({ userId, currentUser, gamificationState, progress }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'performance'>('overview');

  const getEngagementLevel = (score: number) => {
    if (score >= 80) return { level: 'Excellent', color: 'text-green-600' };
    if (score >= 60) return { level: 'Good', color: 'text-blue-600' };
    if (score >= 40) return { level: 'Fair', color: 'text-yellow-600' };
    return { level: 'Needs Improvement', color: 'text-red-600' };
  };

  return (
    <div className="learning-analytics bg-surface border border-border rounded-lg p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">📊 Learning Analytics</h2>
            <p className="text-text-secondary">Track your progress and optimize your learning</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-border">
          {[
            { id: 'overview', label: 'Overview', icon: '📈' },
            { id: 'performance', label: 'Performance', icon: '⭐' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-background p-4 rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">{gamificationState.xp}</div>
              <div className="text-sm text-text-secondary">Total XP</div>
            </div>
            
            <div className="bg-background p-4 rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">{Object.values(progress).filter(m => m.completed).length}/4</div>
              <div className="text-sm text-text-secondary">Modules Completed</div>
            </div>
            
            <div className="bg-background p-4 rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">{gamificationState.streak}</div>
              <div className="text-sm text-text-secondary">Current Streak</div>
            </div>
            
            <div className="bg-background p-4 rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">{gamificationState.level}</div>
              <div className="text-sm text-text-secondary">Level</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'performance' && (
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(progress).map(([moduleId, moduleData]) => (
              <div key={moduleId} className="bg-background p-4 rounded-lg border border-border text-center">
                <div className="text-2xl font-bold text-primary">{moduleData.score}%</div>
                <div className="text-sm text-text-secondary">{moduleId.replace('module', 'Module ')} Score</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningAnalytics;
