import React, { useState } from 'react';
import { MessageCircle, Heart, Share, Coins, HelpCircle, CheckCircle } from 'lucide-react';

const FeedCard = ({ item, user, onAnswerHelp }) => {
  const [showAnswerForm, setShowAnswerForm] = useState(false);
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return;
    
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      onAnswerHelp(item);
      setShowAnswerForm(false);
      setAnswer('');
    } catch (error) {
      console.error('Failed to submit answer:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderContent = () => {
    switch (item.type) {
      case 'achievement':
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-text">
                  <span className="font-semibold">{item.user}</span> completed{' '}
                  <span className="text-primary">{item.course}</span>
                </p>
                <p className="text-sm text-text-muted">Earned {item.zaraEarned} $zara</p>
              </div>
            </div>
          </div>
        );
      
      case 'newCourse':
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <Coins className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-text">
                  <span className="font-semibold">{item.creator}</span> published{' '}
                  <span className="text-primary">{item.course}</span>
                </p>
                <p className="text-sm text-text-muted">{item.price} $zara</p>
              </div>
            </div>
          </div>
        );
      
      case 'helpRequest':
        return (
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1">
                <p className="text-text">
                  <span className="font-semibold">{item.user}</span> needs help with{' '}
                  <span className="text-primary">{item.lesson}</span>
                </p>
                <p className="text-sm text-text-muted mt-1">{item.question}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-warning font-semibold">
                    {item.bountyZara} $zara bounty
                  </span>
                  <span className="text-xs text-text-muted">{item.timeAgo}</span>
                </div>
              </div>
            </div>
            
            {!showAnswerForm ? (
              <button
                onClick={() => setShowAnswerForm(true)}
                className="btn-primary text-sm py-2 px-4"
              >
                Answer (+{item.bountyZara} $zara)
              </button>
            ) : (
              <div className="space-y-3 p-4 bg-surface-hover rounded-lg">
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Share your knowledge to help..."
                  className="w-full p-3 bg-surface border border-border rounded-lg text-text placeholder-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!answer.trim() || isSubmitting}
                    className={`text-sm py-2 px-4 rounded-lg font-semibold transition-all ${
                      answer.trim() && !isSubmitting
                        ? 'btn-success'
                        : 'bg-surface text-text-muted cursor-not-allowed'
                    }`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Answer'}
                  </button>
                  <button
                    onClick={() => setShowAnswerForm(false)}
                    className="btn-secondary text-sm py-2 px-4"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="card">
      {renderContent()}
      
      <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
        <div className="flex items-center space-x-6">
          <button className="flex items-center space-x-2 text-text-muted hover:text-text transition-colors">
            <Heart className="w-4 h-4" />
            <span className="text-sm">{item.likes || 0}</span>
          </button>
          <button className="flex items-center space-x-2 text-text-muted hover:text-text transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">{item.comments || 0}</span>
          </button>
          <button className="flex items-center space-x-2 text-text-muted hover:text-text transition-colors">
            <Share className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
        </div>
        
        <span className="text-xs text-text-muted">{item.timeAgo}</span>
      </div>
    </div>
  );
};

const SocialFeed = ({ feedItems, user, onAnswerHelp }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Learning Feed</h1>
        <p className="text-text-muted">See what the community is learning and earning</p>
      </div>
      
      <div className="space-y-4">
        {feedItems.map(item => (
          <FeedCard
            key={item.id}
            item={item}
            user={user}
            onAnswerHelp={onAnswerHelp}
          />
        ))}
      </div>
      
      {feedItems.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No activity yet</h3>
          <p className="text-text-muted">Start learning to see community activity</p>
        </div>
      )}
    </div>
  );
};

export default SocialFeed;