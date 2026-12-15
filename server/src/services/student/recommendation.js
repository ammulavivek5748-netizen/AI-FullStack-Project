import exp from "express";
import { requireLogin } from "../../middlewares/requireLogin.js";
import { verifyRole } from "../../middlewares/verifyRole.js";
import { Team } from "../../models/TeamModel.js";
import studentRouter from "./event.js";


// Suggesting teams for a particular event based on student's skills and team's required skills
studentRouter.get("/recommendation/teams/:eventId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Suggesting students for a particular team based on team's required skills and student's skills
studentRouter.get("/recommendation/students/:teamId",requireLogin,verifyRole("student"),async(req,res)=>{})
