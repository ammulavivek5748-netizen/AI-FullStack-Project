import exp from "express";
import { requireLogin } from "../../middlewares/requireLogin.js";
import { verifyRole } from "../../middlewares/verifyRole.js";
import studentRouter from "./event.js";
import { TeamRequest } from "../../models/TeamRequestModel.js";
import { Team } from "../../models/TeamModel.js";

// Individual sends join request to a team for a particular event
studentRouter.post("/request/join/:teamId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Team Leader invites an individual to join a team for a particular event
studentRouter.post("/request/invite/:teamId/:studentId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Team leader views all the join requests received for a particular team
studentRouter.get("/request/recieved/:eventId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Team Leader views all the invitations sent for a particular team
studentRouter.get("/request/sent/:eventId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Accepting request for particular event and team
studentRouter.post("/request/accept/:requestId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Rejecting request for particular event and team
studentRouter.post("/request/reject/:requestId",requireLogin,verifyRole("student"),async(req,res)=>{})

// Canceling request for particular event and team
studentRouter.post("/request/cancel/:requestId",requireLogin,verifyRole("student"),async(req,res)=>{})