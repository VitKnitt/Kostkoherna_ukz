import { IntroFAQ } from './intro/FAQ/IntroFAQ';
import { IntroIntro } from './intro/IntroIntro';
import { IntroNews } from './intro/IntroNews';
import { IntroWhoWeAre } from './intro/IntroWhoWeAre';
import type { JSX } from 'react';
import { Video } from './intro/Video';

export default function Home(): JSX.Element {
  return (
    <section className="flex flex-col justify-evenly">
      <IntroIntro />
      <div className="bg-six">
        <IntroWhoWeAre />
        <IntroNews />
        <Video />
        <IntroFAQ />
      </div>
    </section>
  );
}
