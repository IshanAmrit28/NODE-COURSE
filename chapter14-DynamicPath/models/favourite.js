// Core Modules
const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");

const favouriteDataPath = path.join(rootDir, "data", "favourite.json");

module.exports = class Favourite {
  static addToFavourite(id, callback) {
    Favourite.getFavourites((favourite) => {
      if (favourite.includes(id)) {
        callback("already marked fav");
        console.log("Already in Favourite");
      } else {
        favourite.push(id);
        fs.writeFile(favouriteDataPath, JSON.stringify(favourite), callback);
      }
    });
  }

  static getFavourites(callback) {
    fs.readFile(favouriteDataPath, (err, data) => {
      callback(!err ? JSON.parse(data) : []);
    });
  }

  static deleteById(delhomeId, callback) {
    Favourite.getFavourites((homeIds) => {
      homeIds = homeIds.filter((homeId) => homeId !== delhomeId);

      fs.writeFile(favouriteDataPath, JSON.stringify(homeIds), (error) => {
        Favourite.deleteById(homeIds, callback);
      });
    });
  }
};
