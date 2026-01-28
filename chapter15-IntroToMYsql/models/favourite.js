// Core Modules
const db = require("../utils/databaseUtil");

module.exports = class Favourite {
  static addToFavourite(id) {
    return db.execute("INSERT IGNORE INTO `favourites` (`id`) VALUES (?)", [
      id,
    ]);
    console.log("queery done");
  }

  static getFavourites() {
    return db.execute(`SELECT h.*
FROM favourites f
LEFT JOIN homes h
ON f.id=h.id ;`);
    console.log("queery done");
  }

  static deleteById(delhomeId) {
    return db.execute("DELETE FROM favourites WHERE id=?", [delhomeId]);
  }
};
