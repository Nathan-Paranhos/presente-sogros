const SpotifyEmbed = () => {
  return (
    <div className="w-full max-w-md mx-auto">
      <iframe
        style={{ borderRadius: '12px' }}
        src="https://open.spotify.com/embed/playlist/37i9dQZF1DX3rxVfibe1L0?utm_source=generator&theme=0"
        width="100%"
        height="152"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Spotify Playlist"
        className="opacity-90 hover:opacity-100 transition-opacity duration-500"
      />
    </div>
  );
};

export default SpotifyEmbed;
