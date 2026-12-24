import { Ear, HandHeart, HeartHandshake, ThumbsUp, Wrench } from 'lucide-react';
import { serviceTips } from '../../content/lesson.ts';

const icons = [Ear, HandHeart, Wrench, ThumbsUp, HeartHandshake];

export function ServiceTips() {
  return (
    <section className="tips">
      <h3>Tips for great service</h3>
      <ol>
        {serviceTips.map((tip, i) => {
          const Icon = icons[i];
          return <li key={tip}><Icon size={26} aria-hidden />{tip}</li>;
        })}
      </ol>
    </section>
  );
}
