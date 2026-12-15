import exp from "express";
import { requireLogin } from "../../middlewares/requireLogin.js";
import { verifyRole } from "../../middlewares/verifyRole.js";
import studentRouter from "./event.js";

// create a team for a particular event
studentRouter.post("/team/create/:eventId",requireLogin,verifyRole("student"),async(req,res)=>{})

// retrieve student's team for a particular event
studentRouter.get("/team/my/:eventId",requireLogin,verifyRole("student"),async(req,res)=>{})

// view team details for a particular event
studentRouter.get("/team/details/:teamId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Retrieve incomplete teams for a particular event
studentRouter.get("/team/available/:eventId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Update required skills for a particular team
studentRouter.put("/team/requirements/:teamId",requireLogin,verifyRole("student"),async(req,res)=>{})

// leave a team for a particular event
studentRouter.delete("/team/leave/:teamId",requireLogin,verifyRole("student"),async(req,res)=>{})

// finalize a team for a particular event
studentRouter.post("/team/finalize/:teamId",requireLogin,verifyRole("student"),async(req,res)=>{})