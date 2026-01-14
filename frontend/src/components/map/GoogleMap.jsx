const GoogleMap = () => {
  return (
    <div className="h-full rounded-xl overflow-hidden border">
      <iframe
        title="google-map"
        className="w-full h-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=11.7755,78.2097&z=13&output=embed"
      />
    </div>
  );
};

export default GoogleMap;
