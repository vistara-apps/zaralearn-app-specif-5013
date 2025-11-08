import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Clock, Coins } from 'lucide-react';

const LessonViewer = ({ 
  course, 
  lesson, 
  user, 
  onCompleteLesson, 
  onNextLesson, 
  onBackToCourse 
}) => {
  const [isCompleted, setIsCompleted] = useState(
    user.completedLessons.includes(lesson.id)
  );
  const [viewTime, setViewTime] = useState(0);
  const [isViewing, setIsViewing] = useState(false);

  const currentLessonIndex = course.lessons.findIndex(l => l.id === lesson.id);
  const nextLesson = course.lessons[currentLessonIndex + 1];
  const requiredViewTime = Math.floor(lesson.estimatedMinutes * 60 * 0.8); // 80% of estimated time

  React.useEffect(() => {
    let interval;
    if (isViewing && !isCompleted) {
      interval = setInterval(() => {
        setViewTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isViewing, isCompleted]);

  const handleStartViewing = () => {
    setIsViewing(true);
  };

  const handleCompleteLesson = () => {
    if (viewTime >= requiredViewTime || isCompleted) {
      setIsCompleted(true);
      if (!user.completedLessons.includes(lesson.id)) {
        onCompleteLesson(lesson);
      }
    }
  };

  const canComplete = viewTime >= requiredViewTime || isCompleted;
  const progressPercentage = Math.min((viewTime / requiredViewTime) * 100, 100);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToCourse}
          className="flex items-center space-x-2 text-text-muted hover:text-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </button>
        
        <div className="text-sm text-text-muted">
          Lesson {currentLessonIndex + 1} of {course.lessons.length}
        </div>
      </div>

      {/* Course Info */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-text mb-2">{lesson.title}</h1>
            <p className="text-text-muted">{course.title}</p>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-text-muted">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{lesson.estimatedMinutes} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Coins className="w-4 h-4 text-accent" />
              <span>{lesson.earnableZara} $zara</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {!isCompleted && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-text-muted mb-2">
              <span>Progress</span>
              <span>{Math.floor(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-surface-hover rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Lesson Content */}
      <div className="card">
        <div className="space-y-6">
          {/* Video/Content Area */}
          <div className="aspect-video bg-gradient-to-br from-surface-hover to-surface rounded-lg flex items-center justify-center">
            {!isViewing ? (
              <button
                onClick={handleStartViewing}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Lesson
              </button>
            ) : (
              <div className="text-center space-y-4">
                <div className="text-6xl">📚</div>
                <div className="text-xl font-semibold">Learning in Progress...</div>
                <div className="text-text-muted">
                  Time viewed: {Math.floor(viewTime / 60)}:{(viewTime % 60).toString().padStart(2, '0')}
                </div>
              </div>
            )}
          </div>

          {/* Lesson Description */}
          <div className="prose prose-invert max-w-none">
            <h3 className="text-lg font-semibold text-text mb-3">What you'll learn</h3>
            <p className="text-text-muted leading-relaxed">
              This lesson covers the fundamentals of {lesson.title.toLowerCase()}. 
              You'll gain practical knowledge and hands-on experience that you can 
              apply immediately. By the end of this lesson, you'll have a solid 
              understanding of the key concepts and be ready to move on to more 
              advanced topics.
            </p>
            
            <div className="mt-6 p-4 bg-surface-hover rounded-lg">
              <h4 className="font-semibold text-text mb-2">Key Takeaways:</h4>
              <ul className="text-text-muted space-y-1">
                <li>• Understanding core concepts</li>
                <li>• Practical implementation techniques</li>
                <li>• Best practices and common pitfalls</li>
                <li>• Real-world applications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {isCompleted && (
            <div className="flex items-center space-x-2 text-success">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Completed</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCompleteLesson}
            disabled={!canComplete}
            className={`font-semibold py-3 px-6 rounded-lg transition-all ${
              canComplete
                ? 'btn-success'
                : 'bg-surface-hover text-text-muted cursor-not-allowed'
            }`}
          >
            {isCompleted ? 'Completed' : `Complete Lesson (+${lesson.earnableZara} $zara)`}
          </button>
          
          {nextLesson && isCompleted && (
            <button
              onClick={() => onNextLesson(nextLesson)}
              className="btn-primary flex items-center space-x-2"
            >
              <span>Next Lesson</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonViewer;