import express, { urlencoded } from "express";
import { db_connect } from "./utils/db.js";
import userRouter from "./routes/user.routes.js";

const app = express();

// for handling json data
app.use(express.json()); 

// for handling form data
app.use(urlencoded({ extended: true }));


// setting router
app.use("/api/user", userRouter);



// listening
app.listen(process.env.PORT, () => {
  console.log(`listening on PORT ${process.env.PORT}`);

  // connecting to databse
  db_connect();
});
