import type { JSX } from 'react';

export function Video(): JSX.Element {
  return (
    <section className="bg-[url('/BGHerna/video.svg')] bg-cover flex justify-evenly flex-wrap gap-10 p-5 py-20">
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/zkZrWBEZbjk?si=-nX3mZJoEHOgc_XW"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      ></iframe>
    </section>
  );
}
