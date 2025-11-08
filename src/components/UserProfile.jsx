import React from 'react';
import { Trophy, BookOpen, Coins, Calendar, Star } from 'lucide-react';
import TokenBalance from './TokenBalance';

const StatCard = ({ icon: Icon, label, value, color = 'text-primary' }) => (
  <div className="card text-center">
    <Icon className={`w-8 h-8 ${color} mx-auto mb-2`} />
    <div className="text-2xl font-bold text-text">{value}</div>
    <div className="text-sm text-text-muted">{label}</div>
  </div>
);

const Badge = ({ title, description, earned = false }) => (
  <div className={`card ${earned ? 'border-accent' : 'opacity-50'}`}>
    <div className="flex items-center space-x-3">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
        earned ? 'bg-accent/20' : 'bg-surface-hover'
      }`}>
        <Trophy className={`w-6 h-6 ${earned ? 'text-accent' : 'text-text-muted'}`} />
      </div>
      <div>
        <div className={`font-semibold ${earned ? 'text-text' : 'text-text-muted'}`}>
          {title}
        </div>
        <div className="text-sm text-text-muted">{description}</div>
      </div>
    </div>
  </div>
);

const UserProfile = ({ user }) => {
  const badges = [
    {
      title: 'First Steps',
      description: 'Complete your first lesson',
      earned: user.completedLessons.length > 0
    },
    {
      title: 'Helpful Helper',
      description: 'Answer 5 help requests',
      earned: user.reputationScore >= 5
    },
    {
      title: 'Course Collector',
      description: 'Enroll in 3 courses',
      earned: user.enrolledCourses.length >= 3
    },
    {
      title: 'Earning Expert',
      description: 'Earn 50 $zara total',
      earned: user.totalEarned >= 50
    },
    {
      title: 'Streak Master',
      description: 'Maintain a 7-day learning streak',
      earned: user.learningStreak >= 7
    },
    {
      title: 'Community Champion',
      description: 'Reach reputation score of 25',
      earned: user.reputationScore >= 25
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {user.fid.toString().slice(-2)}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text">User #{user.fid}</h1>
              <p className="text-text-muted">Learning since {new Date(user.joinedAt).toLocaleDateString()}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-warning" />
                  <span className="text-sm text-text-muted">Reputation: {user.reputationScore}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-muted">Streak: {user.learningStreak} days</span>
                </div>
              </div>
            </div>
          </div>
          
          <TokenBalance balance={user.zaraBalance} variant="detailed" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={Coins}
          label="Total Earned"
          value={user.totalEarned}
          color="text-accent"
        />
        <StatCard
          icon={Coins}
          label="Total Spent"
          value={user.totalSpent}
          color="text-warning"
        />
        <StatCard
          icon={BookOpen}
          label="Courses Enrolled"
          value={user.enrolledCourses.length}
          color="text-primary"
        />
        <StatCard
          icon={Trophy}
          label="Lessons Completed"
          value={user.completedLessons.length}
          color="text-success"
        />
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((badge, index) => (
            <Badge key={index} {...badge} />
          ))}
        </div>
      </div>

      {/* Learning Progress */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text mb-4">Learning Journey</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-text-muted">Current Balance</span>
            <span className="font-semibold text-text">{user.zaraBalance} $zara</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-muted">Learning Streak</span>
            <span className="font-semibold text-accent">{user.learningStreak} days</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-muted">Reputation Score</span>
            <span className="font-semibold text-warning">{user.reputationScore}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-muted">Member Since</span>
            <span className="font-semibold text-text">
              {new Date(user.joinedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;