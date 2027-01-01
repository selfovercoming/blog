import type { ReactNode } from 'react';

export function T({ ko, en }: { ko: ReactNode; en: ReactNode }) {
  return (
    <>
      <span lang="ko" data-t="ko">
        {ko}
      </span>
      <span lang="en" data-t="en">
        {en}
      </span>
    </>
  );
}

// the same for whole sections of a post
export function Ko({ children }: { children: ReactNode }) {
  return (
    <div lang="ko" data-t="ko">
      {children}
    </div>
  );
}

export function En({ children }: { children: ReactNode }) {
  return (
    <div lang="en" data-t="en">
      {children}
    </div>
  );
}
