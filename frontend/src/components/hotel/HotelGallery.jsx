const STATIC_BASE = import.meta.env.VITE_STATIC_BASE_URL;

const HotelGallery = ({ images = [] }) => {
  if (!images.length) return null;

  const imgs = images.slice(0, 5); // max 5 images

  /* ================= 1 IMAGE ================= */
  if (imgs.length === 1) {
    return (
      <div className="rounded-2xl overflow-hidden max-h-[300px]">
        <img
          src={`${STATIC_BASE}${imgs[0]}`}
          alt="hotel"
          className="w-full h-[300px] object-cover"
        />
      </div>
    );
  }

  /* ================= 2 IMAGES ================= */
  if (imgs.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden max-h-[300px]">
        {imgs.map((img, i) => (
          <img
            key={i}
            src={`${STATIC_BASE}${img}`}
            alt="hotel"
            className="w-full h-[300px] object-cover"
          />
        ))}
      </div>
    );
  }

  /* ================= 3 IMAGES ================= */
  if (imgs.length === 3) {
    return (
      <div className="grid grid-cols-3 grid-rows-2 gap-2 rounded-2xl overflow-hidden max-h-[300px]">
        <div className="col-span-2 row-span-2">
          <img
            src={`${STATIC_BASE}${imgs[0]}`}
            alt="hotel"
            className="w-full h-full object-cover"
          />
        </div>

        {imgs.slice(1).map((img, i) => (
          <img
            key={i}
            src={`${STATIC_BASE}${img}`}
            alt="hotel"
            className="w-full h-full object-cover"
          />
        ))}
      </div>
    );
  }

  /* ================= 4 IMAGES ================= */
  if (imgs.length === 4) {
    return (
      <div className="grid grid-cols-2 grid-rows-2 gap-2 rounded-2xl overflow-hidden max-h-[300px]">
        {imgs.map((img, i) => (
          <img
            key={i}
            src={`${STATIC_BASE}${img}`}
            alt="hotel"
            className="w-full h-full object-cover"
          />
        ))}
      </div>
    );
  }

  /* ================= 5 IMAGES ================= */
  return (
    <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden max-h-[300px]">
      <div className="col-span-2 row-span-2">
        <img
          src={`${STATIC_BASE}${imgs[0]}`}
          alt="hotel"
          className="w-full h-full object-cover"
        />
      </div>

      {imgs.slice(1).map((img, i) => (
        <img
          key={i}
          src={`${STATIC_BASE}${img}`}
          alt="hotel"
          className="w-full h-full object-cover"
        />
      ))}
    </div>
  );
};

export default HotelGallery;
