/* eslint-disable no-console */
import {Server} from "http"

import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";
import { seedSuperAdmin } from "./app/utils/seedSuperAdmin";
//import { promise } from "zod";


let server: Server;

//"mongodb+srv://mongodb:mongodb@cluster0.moefco9.mongodb.net/tour-management-backend"


const startServer = async() =>{
  try {
    // console.log(envVars.NODE_ENV)
    await mongoose.connect(envVars.DB_URL)
  console.log("Connected to DB!!");

  server = app.listen(envVars.PORT, () => {
    console.log(`Server is listening to port ${envVars.PORT}`);
  })
  } catch (error) {
    console.log(error)
  }
}

(async () => {
    await startServer()
    await seedSuperAdmin()
})()


process.on("SIGTERM", () => {
    console.log("Sigterm Signal received... Server shutting down..")

    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    process.exit(1)
})

process.on("SIGINT", () => {
    console.log("SigINT Signal received... Server shutting down..")

    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    process.exit(1)
})


process.on("unhandledRejection", (err) => {
    console.log("Unhandled Rejection detected... Server shutting down..",err)

    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    process.exit(1)
})

//Unhandler rejection error
//Promise.reject(new Error("I forgot to catch this promise"))


//Uncaught Exception Error
//throw new Error("I forgot to handle this local error")
