import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import TokenBalance from './components/TokenBalance';
import CourseMarketplace from './components/CourseMarketplace';
import LessonViewer from './components/LessonViewer';
import SocialFeed from './components/SocialFeed';
import UserProfile from './components/UserProfile';
import { usePaymentContext } from './hooks/usePaymentContext';
import { mockCourses, mockUser, mockFeedItems } from './data/mockData';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('marketplace');
  const [user, setUser] = useState(mockUser);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [courses] = useState(mockCourses);
  const [feedItems] = useState(mockFeedItems);
  const [showCelebration, setShowCelebration] = useState(false);

  // Simulate airdrop on wallet connection
  useEffect(() => {
    if (isConnected && user.zaraBalance === 0) {
      setUser(prev => ({
        ...prev,
        zaraBalance: 10,
        totalEarned: 10
      }));
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  }, [isConnected]);

  const handleEnrollCourse = async (course) => {
    if (user.zaraBalance >= course.priceInZara) {
      setUser(prev => ({
        ...prev,
        zaraBalance: prev.zaraBalance - course.priceInZara,
        totalSpent: prev.totalSpent + course.priceInZara,
        enrolledCourses: [...prev.enrolledCourses, course.id]
      }));
      setSelectedCourse(course);
      setCurrentView('lesson');
      setSelectedLesson(course.lessons[0]);
    }
  };

  const handleCompleteLesson = (lesson) => {
    const earnedZara = lesson.earnableZara;
    setUser(prev => ({
      ...prev,
      zaraBalance: prev.zaraBalance + earnedZara,
      totalEarned: prev.totalEarned + earnedZara,
      completedLessons: [...prev.completedLessons, lesson.id]
    }));
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2000);
  };

  const handleAnswerHelp = (helpRequest) => {
    const earnedZara = helpRequest.bountyZara;
    setUser(prev => ({
      ...prev,
      zaraBalance: prev.zaraBalance + earnedZara,
      totalEarned: prev.totalEarned + earnedZara,
      reputationScore: prev.reputationScore + 1
    }));
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2000);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-primary">ZaraLearn</h1>
            <p className="text-xl text-text-muted">Learn, earn, and pay with $zara</p>
            <p className="text-text-muted">Education without borders</p>
          </div>
          
          <div className="card space-y-4">
            <h2 className="text-xl font-semibold">Get Started</h2>
            <p className="text-text-muted text-sm">
              Connect your wallet to receive 10 starter $zara tokens and begin your learning journey.
            </p>
            <ConnectButton />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="card">
              <div className="text-accent font-semibold">Earn</div>
              <div className="text-text-muted">Complete lessons and help peers</div>
            </div>
            <div className="card">
              <div className="text-primary font-semibold">Learn</div>
              <div className="text-text-muted">Access curated courses</div>
            </div>
            <div className="card">
              <div className="text-warning font-semibold">Social</div>
              <div className="text-text-muted">Learn with friends</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        user={user}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentView === 'marketplace' && (
          <CourseMarketplace 
            courses={courses}
            user={user}
            onEnrollCourse={handleEnrollCourse}
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              setCurrentView('lesson');
              setSelectedLesson(course.lessons[0]);
            }}
          />
        )}
        
        {currentView === 'lesson' && selectedCourse && selectedLesson && (
          <LessonViewer 
            course={selectedCourse}
            lesson={selectedLesson}
            user={user}
            onCompleteLesson={handleCompleteLesson}
            onNextLesson={(nextLesson) => setSelectedLesson(nextLesson)}
            onBackToCourse={() => setCurrentView('marketplace')}
          />
        )}
        
        {currentView === 'feed' && (
          <SocialFeed 
            feedItems={feedItems}
            user={user}
            onAnswerHelp={handleAnswerHelp}
          />
        )}
        
        {currentView === 'profile' && (
          <UserProfile user={user} />
        )}
      </main>
      
      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-success text-white px-6 py-4 rounded-lg shadow-glow animate-scale-in">
            <div className="text-center">
              <div className="text-2xl font-bold">🎉 +{user.zaraBalance > 10 ? '2' : '10'} $zara!</div>
              <div className="text-sm opacity-90">
                {user.zaraBalance > 10 ? 'Lesson completed!' : 'Welcome bonus!'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;