const joi = require("joi");

module.exports.listingSchema = joi.object({
  listing: joi
    .object({
      title: joi.string().required().trim().min(3).max(100),
      description: joi.string().required().trim().min(10).max(5000),
      location: joi.string().required().trim().min(2).max(100),
      country: joi.string().required().trim().min(2).max(100),
      price: joi.number().required().min(1000).max(10000000),
      image: joi.string().allow("", null),
      category: joi
        .string()
        .required()
        .valid(
          "All",
          "Trending",
          "Rooms",
          "Iconic Cities",
          "Mountains",
          "Castles",
          "Amazing Pools",
          "Camping",
          "Farms",
          "Arctic",
          "Domes",
          "Boats"
        ),
    })
    .required(),
});

module.exports.reviewSchema = joi.object({
  review: joi
    .object({
      rating: joi.number().required().min(1).max(5).integer(),
      comment: joi.string().required().trim().min(1).max(5000),
    })
    .required(),
});
