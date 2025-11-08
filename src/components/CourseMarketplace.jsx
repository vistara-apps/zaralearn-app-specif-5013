import React, { useState } from 'react';
import { Star, Clock, Users, BookOpen } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const CourseCard = ({ course, user, onEnrollCourse, onSelectCourse }) => {
  const { createSession } = usePaymentContext();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const isEnrolled = user.enrolledCourses.includes(course.id);
  const canAfford = user.zaraBalance >= course.priceInZara;

  const handleEnroll = async () => {
    if (!canAfford) return;
    
    setIsEnrolling(true);
    try {
      await createSession();
      onEnrollCourse(course);
    } catch (error) {
      console.error('Enrollment failed:', error);
    } finally {
      setIsEnrolling(false);
    }
  };

  return (
    <div className="card card-hover cursor-pointer" onClick={() => onSelectCourse(course)}>
      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center">
        <BookOpen className="w-12 h-12 text-primary" />
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-text mb-1">{course.title}</h3>
          <p className="text-text-muted text-sm line-clamp-2">{course.description}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm text-text-muted">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-warning fill-current" />
              <span>{course.averageRating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{course.totalLessons} lessons</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{course.totalEnrollments}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-primary">{course.priceInZara}</span>
            <span className="text-sm text-text-muted">$zara</span>
          </div>
          
          {isEnrolled ? (
            <button className="btn-success text-sm py-2 px-4">
              Continue Learning
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEnroll();
              }}
              disabled={!canAfford || isEnrolling}
              className={`text-sm py-2 px-4 rounded-lg font-semibold transition-all ${
                canAfford && !isEnrolling
                  ? 'btn-primary'
                  : 'bg-surface-hover text-text-muted cursor-not-allowed'
              }`}
            >
              {isEnrolling ? 'Enrolling...' : `Enroll for ${course.priceInZara} $zara`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const CourseMarketplace = ({ courses, user, onEnrollCourse, onSelectCourse }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || course.difficulty === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">Course Marketplace</h1>
          <p className="text-text-muted">Discover quality courses and start learning</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 bg-surface border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-surface border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            user={user}
            onEnrollCourse={onEnrollCourse}
            onSelectCourse={onSelectCourse}
          />
        ))}
      </div>
      
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No courses found</h3>
          <p className="text-text-muted">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default CourseMarketplace;