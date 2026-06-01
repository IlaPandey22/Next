import mongoose from "mongoose";

export const ConnectDB = async () => {
  try {
    await mongoose.connect(
         'mongodb://MongoDemo:Ilamongodb%4012%23@ac-1npzuef-shard-00-00.dlwbqzf.mongodb.net:27017,ac-1npzuef-shard-00-01.dlwbqzf.mongodb.net:27017,ac-1npzuef-shard-00-02.dlwbqzf.mongodb.net:27017/?ssl=true&replicaSet=atlas-nxs2l8-shard-0&authSource=admin&appName=Cluster0'
    );
    console.log("DB connected");
  } catch (error) {
    console.log("DB connection error:", error);
  }
};