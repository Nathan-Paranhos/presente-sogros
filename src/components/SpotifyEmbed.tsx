const SpotifyEmbed = () => {
  // Track ID: 2taTIuvGDakcWjchg6Sqri
  const trackId = '2taTIuvGDakcWjchg6Sqri';

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Spotify Track Embed */}
      <div className="overflow-hidden rounded-xl">
        <iframe
          style={{ borderRadius: '12px' }}
          src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
          width="100%"
          height="352"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Nossa Música"
          className="opacity-90 hover:opacity-100 transition-opacity duration-500"
        />
      </div>
    </div>
  );
};

export default SpotifyEmbed;
