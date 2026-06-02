const Transaction = require("../models/transaction");
var moment = require("moment");

module.exports.profilebydate = async function (req, res) {
  var todaysSale = 0;
  var todayschotagst = 0;
  var todaysbadagst = 0;
  console.log(req.params.date);
  var mydate = moment(req.params.date, "YYYY-MM-DD").startOf("day");

  try {
    const obj = await Transaction.aggregate([
      {
        $match: {
          createdAt: {
            $gte: mydate.toDate(),
            $lte: moment(mydate).endOf("day").toDate(),
          },
        },
      },
      {
        $group: {
          _id: "",
          total: {
            $sum: "$netPrice",
          },
          totalchotagst: {
            $sum: "$gstAsPerfive",
          },
          totalbadagst: {
            $sum: "$gstAsPertwel",
          },
        },
      },
    ]);

    if (obj && obj[0]) {
      todaysSale = obj[0].total;
      todayschotagst = obj[0].totalchotagst;
      todaysbadagst = obj[0].totalbadagst;
    }

    const transactions = await Transaction.find({
      createdAt: {
        $gte: mydate.toDate(),
        $lte: moment(mydate).endOf("day").toDate(),
      },
    }).sort({ createdAt: "descending" });

    return res.render("user_profile", {
      title: "User Profile",
      transactions: transactions,
      moment: moment,
      todaysSale: todaysSale,
      todayschotagst: todayschotagst,
      todaysbadagst: todaysbadagst,
    });
  } catch (err) {
    console.log("Error in profilebydate:", err);
    return res.redirect("back");
  }
};

module.exports.profile = async function (req, res) {
  const today = moment().startOf("day");
  var todaysSale = 0;
  var todayschotagst = 0;
  var todaysbadagst = 0;

  try {
    const obj = await Transaction.aggregate([
      {
        $match: {
          createdAt: {
            $gte: today.toDate(),
            $lte: moment(today).endOf("day").toDate(),
          },
        },
      },
      {
        $group: {
          _id: "",
          total: {
            $sum: "$netPrice",
          },
          totalchotagst: {
            $sum: "$gstAsPerfive",
          },
          totalbadagst: {
            $sum: "$gstAsPertwel",
          },
        },
      },
    ]);

    if (obj && obj[0]) {
      todaysSale = obj[0].total;
      todayschotagst = obj[0].totalchotagst;
      todaysbadagst = obj[0].totalbadagst;
    }

    const transactions = await Transaction.find({
      createdAt: {
        $gte: today.toDate(),
        $lte: moment(today).endOf("day").toDate(),
      },
    }).sort({ transactionNumber: "descending" });

    return res.render("user_profile", {
      title: "User Profile",
      transactions: transactions,
      moment: moment,
      todaysSale: todaysSale,
      todayschotagst: todayschotagst,
      todaysbadagst: todaysbadagst,
    });
  } catch (err) {
    console.log("Error in profile:", err);
    return res.redirect("back");
  }
};

module.exports.month = async function (req, res) {
  const today = moment().startOf("day");
  var thirty_days_ago = moment().subtract(32, "days").toDate();

  try {
    const transactions = await Transaction.aggregate([
      {
        $match: {
          createdAt: {
            $gte: thirty_days_ago,
            $lte: moment(today).endOf("day").toDate(),
          },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          sum: { $sum: "$netPrice" },
        },
      },
    ]).sort({ _id: "ascending" });

    console.log(transactions);
    return res.render("month", {
      title: "Last 30 days ",
      transactions: transactions,
      moment: moment,
    });
  } catch (err) {
    console.log("Error in month:", err);
    return res.redirect("back");
  }
};

module.exports.destroy = async function (req, res) {
  try {
    const post = await Transaction.findById(req.params.id);
    if (post) {
      await post.remove();
    }
    return res.redirect("back");
  } catch (err) {
    console.log("Error in destroy:", err);
    return res.redirect("back");
  }
};
