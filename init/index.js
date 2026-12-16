const mongoose = require("mongoose");
const initData = require("./indiaData.js");
const Listing = require("../models/listing.js");

// const mongoURI = "mongodb://localhost:27017/wanderlust";
const mongoURI = "mongodb://localhost:27017/NomadKey";

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

async function main() {
  await mongoose.connect(mongoURI);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6a95bedcc50d249360a8f91e",
    category: obj.category || "Rooms",
  }));
  await Listing.insertMany(initData.data);
  console.log("Database initialized with sample data.");
};

initDB();

// initDB().then(() => {
//     console.log("Database initialization complete.");
//     mongoose.connection.close();
// }).catch((err) => {
//     console.error("Error initializing database:", err);
//     mongoose.connection.close();
// });
