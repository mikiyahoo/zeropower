import React from 'react';
import clsx from 'clsx';
import Link from 'next/link';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author?: string;
  imageUrl?: string;
  className?: string;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  slug,
  title,
  excerpt,
  date,
  author,
  imageUrl,
  className,
}) => {
  return (
    <Link href={`/blog/${slug}`} className={clsx('card blog-card', className)}>
      {imageUrl && <img src={imageUrl} alt={title} />}
      <div className="content">
        <h3>{title}</h3>
        <p className="excerpt">{excerpt}</p>
        <div className="meta">
          <span>{date}</span>
          {author && <span> • {author}</span>}
        </div>
      </div>
    </Link>
  );
};