import React from 'react';
import clsx from 'clsx';

interface HeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
  subheading?: string;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 1,
  children,
  className,
  subheading,
}) => {
  const Tag = `h${level}` as React.ElementType;
  return (
    <>
      <Tag className={clsx(className)}>{children}</Tag>
      {subheading && <p className="subheading">{subheading}</p>}
    </>
  );
};
