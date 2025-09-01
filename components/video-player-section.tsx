import React, { useEffect } from 'react';

export function VideoPlayerSection() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://scripts.converteai.net/edf09555-5385-41f2-87dc-0d565120e077/players/68b0048ac8c4657a794d3083/v4/player.js";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <section data-section="video-player" className="py-16 px-4 sm:px-6 md:px-8 lg:px-12 bg-black">
      <div className="max-w-4xl mx-auto">
        <vturb-smartplayer id="vid-68b0048ac8c4657a794d3083" style={{ display: 'block', margin: '0 auto', width: '100%' }}></vturb-smartplayer>
      </div>
    </section>
  );
}


