const mongo = require("mongodb");

const mongoClient = mongo.MongoClient;

const MONGO_URL = "";

let _db;

const mongoConnect = (callback) => {
  mongoClient
    .connect(MONGO_URL)
    .then((client) => {
      callback();
      _db = client.db("airbnb");
    })
    .catch((err) => {
      console.log("Error connecting to MongoDB", err);
    });
};

const getDb = () => {
  if (_db) {
    return _db;
  } else {
    throw new Error("not connected !");
  }
};

exports.mongoConnect = mongoConnect;
exports.getDb = getDb;
