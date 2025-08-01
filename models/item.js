// Import mongoose 
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  
  name: String, // Name of the item
  quantity: Number, // Quantity No
  price: Number // Price
});

const Item = mongoose.model('Item', itemSchema);
// Export the model 
module.exports = Item;
