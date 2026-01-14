import Hotel from "../models/Hotel.js";

export const verifyHostHotel = async (req, res, next) => {
  const hotel = await Hotel.findOne({ owner: req.user.id });

  if (!hotel) {
    return res.status(403).json("No hotel found for this host");
  }

  req.hotel = hotel; // attach hotel
  next();
};
