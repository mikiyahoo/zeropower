'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

interface BreadcrumbsProps {
  className?: string;
  homeLabel?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  className,
  homeLabel = 'Home',
}) => {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(Boolean);

  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    return { href, label };
  });

  if (breadcrumbs.length === 0) return null;

  return (
    <nav className={clsx('breadcrumbs', className)} aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">{homeLabel}</Link>
        </li>
        {breadcrumbs.map((crumb, idx) => (
          <li key={crumb.href}>
            <span className="separator">/</span>
            {idx === breadcrumbs.length - 1 ? (
              <span>{crumb.label}</span>
            ) : (
              <Link href={crumb.href}>{crumb.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};