import express from "express"
import { createAccount } from "../controller/employeeController.js";

const employeeRouter=express.Router();


employeeRouter.post("/create",createAccount)


export default employeeRouter