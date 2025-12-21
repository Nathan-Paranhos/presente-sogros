const SpotifyEmbed = () => {
  // Playlist ID: 4tG536mVxmEbCzdync1tk9
  const playlistId = '4tG536mVxmEbCzdync1tk9';

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Spotify Playlist Embed */}
      <div className="overflow-hidden rounded-xl">
        <iframe
          style={{ borderRadius: '12px' }}
          src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
          width="100%"
          height="352"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Spotify Playlist"
          className="opacity-90 hover:opacity-100 transition-opacity duration-500"
        />
      </div>
    </div>
  );
};

export default SpotifyEmbed;
