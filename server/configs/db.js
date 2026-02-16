// import mongoose from 'mongoose';

// const connectDB = async () =>{
//     try {
//         mongoose.connection.on('connected', ()=> console.log('Database connected'))
//         await mongoose.connect(`${process.env.MONGODB_URI}/quickgpt`)
//     } catch (error) {
//         console.log(error.message)
//     }
// }

// export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/quickgpt`);
    console.log("Database connected");
  } catch (error) {
    console.log("MongoDB Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
