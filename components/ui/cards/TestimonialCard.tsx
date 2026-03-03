import React from 'react';
import clsx from 'clsx';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  avatarUrl?: string;
  rating?: number; // 1-5
  className?: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  role,
  avatarUrl,
  rating,
  className,
}) => {
  const totalStars = 5;
  const safeRating = Math.max(0, Math.min(totalStars, rating ?? 0));

  return (
    <div className={clsx('card testimonial-card', className)}>
      {avatarUrl && <img src={avatarUrl} alt={author} className="avatar" />}
      <div className="quote">&ldquo;{quote}&rdquo;</div>
      <div className="author">{author}</div>
      {role && <div className="role">{role}</div>}
      {rating !== undefined && (
        <div className="rating" aria-label={`Rating: ${safeRating} out of ${totalStars}`}>
          {Array.from({ length: totalStars }).map((_, index) => {
            const isFilled = index < safeRating;
            return (
              <Star
                key={index}
                className={clsx('star', isFilled && 'filled')}
                size={18}
                strokeWidth={1.8}
                fill={isFilled ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            );
          })}
        </div>
      )}
    </div>
  );
};