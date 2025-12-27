const SpotifyEmbed = () => {
  // Artist ID: 7pdbu3eMq8PO9nLDHAVaWy
  const artistId = '7pdbu3eMq8PO9nLDHAVaWy';

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Spotify Artist Embed */}
      <div className="overflow-hidden rounded-xl">
        <iframe
          style={{ borderRadius: '12px' }}
          src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=0`}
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
