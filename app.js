//core Module
const path=require('path');

//External Module
const express =require('express');


//Local Module
const storeRouter=require("./routes/storeRouter")
const hostRouter=require("./routes/hostRouter")
const rootDir=require("./utils/pathutil");
const errorsController=require("./controllers/Errors")
const {default:mongoose}=require('mongoose');




const app=express();

app.set('view engine','ejs');

app.use(express.urlencoded());
app.use(storeRouter);
app.use("/host",hostRouter);


app.use(express.static(path.join(rootDir ,'public')))

app.use(errorsController.pageNotFound);


const PORT=3000;

const DB_PATH="mongodb+srv://abhishek387mishra:Email%40%23123@mongocl.mqroiw3.mongodb.net/airbnb?appName=MongoCl"

mongoose.connect(DB_PATH).then(()=>{
  console.log('connected to mongoose');
  app.listen(PORT,()=>{
    console.log(`server running on address http://localhost:${PORT}`);
  });
}).catch(err=>{
console.log("error while conecting",err);
});
