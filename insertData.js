const mongoose = require("mongoose");
const Achievement = require("./models/Achievement");

mongoose.connect("mongodb+srv://01fe23bcs075_db_user:5QUgNmdQMWMHpooc@smartportfoliomaker.lrbbhtc.mongodb.net/college?retryWrites=true&w=majority")
  .then(async () => {
    console.log("Connected");

    await Achievement.insertMany([
      {
        studentId: "123",
        type: "paper",
        title: "AI Research Paper",
        description: "Published in IEEE",
        year: 2025,
        status: "approved"
      },
      {
        studentId: "123",
        type: "event",
        title: "Hackathon Winner",
        description: "Won college hackathon",
        year: 2024,
        status: "approved"
      }
    ]);

    console.log("Data inserted");
    process.exit();
  })
  .catch(err => console.log(err));