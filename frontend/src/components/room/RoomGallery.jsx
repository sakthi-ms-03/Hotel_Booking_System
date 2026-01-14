const RoomGallery = ({ images = [] }) => {
    const BASE_URL = import.meta.env.VITE_STATIC_BASE_URL;
  
    const imgs =
      images.length > 0
        ? images.slice(0, 5)
        : ["/images/room-placeholder.jpg"];
  
    const getSrc = (img) =>
      img.startsWith("/") ? `${BASE_URL}${img}` : img;
  
    // 1 IMAGE
    if (imgs.length === 1) {
      return (
        <div className="grid grid-cols-1">
          <img
            src={getSrc(imgs[0])}
            alt="room"
            className="w-full h-60 object-cover rounded"
          />
        </div>
      );
    }
  
    // 2 IMAGES
    if (imgs.length === 2) {
      return (
        <div className="grid grid-cols-2 gap-2">
          {imgs.map((img, i) => (
            <img
              key={i}
              src={getSrc(img)}
              alt="room"
              className="w-full h-52 object-cover rounded"
            />
          ))}
        </div>
      );
    }
  
    // 3 IMAGES
    if (imgs.length === 3) {
      return (
        <div className="grid grid-cols-2 gap-2">
          <img
            src={getSrc(imgs[0])}
            alt="room"
            className="row-span-2 w-full h-full object-cover rounded"
          />
          {imgs.slice(1).map((img, i) => (
            <img
              key={i}
              src={getSrc(img)}
              alt="room"
              className="w-full h-24 object-cover rounded"
            />
          ))}
        </div>
      );
    }
  
    // 4 IMAGES
    if (imgs.length === 4) {
      return (
        <div className="grid grid-cols-2 gap-2">
          {imgs.map((img, i) => (
            <img
              key={i}
              src={getSrc(img)}
              alt="room"
              className="w-full h-36 object-cover rounded"
            />
          ))}
        </div>
      );
    }
  
    // 5 IMAGES
    return (
      <div className="grid grid-cols-2 gap-2">
        <img
          src={getSrc(imgs[0])}
          alt="room"
          className="row-span-2 w-full h-full object-cover rounded"
        />
        {imgs.slice(1).map((img, i) => (
          <img
            key={i}
            src={getSrc(img)}
            alt="room"
            className="w-full h-24 object-cover rounded"
          />
        ))}
      </div>
    );
  };
  
  export default RoomGallery;
  