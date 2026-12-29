import React from 'react';
import { TextSegment } from '../types/exam';

interface RichTextProps {
  segments: TextSegment[];
  className?: string;
}

export const RichText: React.FC<RichTextProps> = ({ segments, className }) => {
  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        const lines = seg.text.split('\n');
        const content = lines.map((line, lIdx) => (
          <React.Fragment key={lIdx}>
            {lIdx > 0 && <br />}
            {line}
          </React.Fragment>
        ));

        if (seg.italic && seg.bold) {
          return (
            <strong key={idx} className="font-semibold italic text-amber-200">
              {content}
            </strong>
          );
        }
        if (seg.italic) {
          return (
            <em key={idx} className="italic text-amber-200/95">
              {content}
            </em>
          );
        }
        if (seg.bold) {
          return (
            <strong key={idx} className="font-semibold text-white">
              {content}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{content}</React.Fragment>;
      })}
    </span>
  );
};
