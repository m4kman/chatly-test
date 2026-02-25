import type { FC } from 'react';
import Marquee from 'react-fast-marquee';

interface FooterMarqueeProps {
  marqueeKeywords: string[];
}

export const FooterMarquee: FC<FooterMarqueeProps> = ({ marqueeKeywords }) => {
  return (
    <div className="mt-10 py-2.5">
      <Marquee direction="left" speed={30} autoFill>
        {marqueeKeywords.map((keyword) => (
          <span
            key={keyword}
            className="text-heading-xs text-primary uppercase tablet:text-heading-md"
          >
            {keyword}
            <span className="px-3">–</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
};
