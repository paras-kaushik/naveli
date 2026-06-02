const { json } = require("express");
const Transaction = require("../models/transaction");
var moment = require("moment");
module.exports.create = function (req, res) {
  var x = req.body;// JSON.parse(req.body.completeTransactionJson);
  var myPurchases = [];
  for (var i = 0; i < x.purchases.length; i++) {
    var ob = {};
    ob["itemNumber"] = x.purchases[i].itemNumber;
    ob["itemName"] = x.purchases[i].itemName;
    ob["itemPrice"] = x.purchases[i].itemPrice;
    ob["itemQuantity"] = x.purchases[i].itemQuantity;
    ob["itemTotalPrice"] = x.purchases[i].itemTotalPrice;
    myPurchases.push(ob);
  }
  console.log("this is me");
  console.log(x);

  Transaction.create(
    {
      transactionNumber: parseInt(x.transactionNumber) || 0,
      transactionName: "TBD",
      transactionType: x.transactionType,
      remarks: x.remarks,
      shopname:x.shopname,
      purchases: myPurchases,
      totalItems: parseInt(x.totalItems) || 0,
      totalPrice: parseInt(x.totalPrice) || 0,
      netPrice: parseInt(x.netPrice) || 0,
      gstAsPerfive: x.gstAsPerfive ? (parseFloat(x.gstAsPerfive) || 0) : 0,
      gstAsPertwel: x.gstAsPertwel ? (parseFloat(x.gstAsPertwel) || 0) : 0,
      createdAt: moment(x.createdAt),
    },
    function (err, post) {
      if (err) {
        console.log("error in creating a transaction");
        console.log(err);
        return;
      }
      if (post) {
        console.log("Greate success");
        return res.redirect("back");
      }
    }
  );
};
