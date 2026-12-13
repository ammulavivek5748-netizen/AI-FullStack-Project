import exp from "express";
import { requireLogin } from "../../middlewares/requireLogin.js";
import { verifyRole } from "../../middlewares/verifyRole.js";
import { Event } from "../../models/EventModel.js";
import { Organizer } from "../../models/OrganizerModel.js";
import { EventEnroll } from "../../models/EventEnrollModel.js";


export const studentRouter = exp.Router();


studentRouter.post("/event/register/:id",requireLogin,verifyRole("student"),async(req,res)=>{
    // get the event id from params
    const id = req.params.id;
    // get the student id 
    const studentId = req.user.id;
    // create document for enrollment
    const enrollment = {
        eventId:id,
        studentId:studentId
    }
    await EventEnroll.create(enrollment);
    //send the response
    res.status(201).json({success:true,message:"enrolled successfully"});
})

// -------------------------------------------------------------------------------------------

//brute force approach - not efficient
// studentRouter.get("/event/get",requireLogin,verifyRole("student"),async(req,res)=>{
//     // get all organizers
//     const organizers = await Organizer.find();
//     // map all the events under each organizer
//     const events = await Promise.all(organizers.map(async(details)=>{
//         console.log(details);
//         // get the events posted by organizer
//         const eventsList = await Event.find({organizerId:details.id});
//         // form the structure
//         const fullDetailsOfEvent = {userName:details.userName,organization:details.organization,allEvents:eventsList};
//         // return the full details of events
//         return fullDetailsOfEvent;
//     }))
//     res.json({success:true,message:"Events retrieved successfully",data:(events.length===0)?"No Organizers posted hackathons":events});
// })

// little optimized approach - still not efficient
// studentRouter.get("/event/get",requireLogin,verifyRole("student"),async(req,res)=>{
//     // get all organizers
//     const organizers = await Organizer.find();
//     // map all the events under each organizer
//     const events = await Event.find();
//     const eventsWithOrganizerDetails = [];
//     for(const org of organizers){
//         const orgEvents = {
//             userName:org.userName,
//             organization:org.organization,
//             allEvents:[]
//         }
//         eventsWithOrganizerDetails.push(orgEvents);
//     }
//     for(const event of events){
//         const organizerId = event.organizerId;
//         const organizerName = organizers.find(org=>org.id.equals(organizerId))?.userName;
//         // find the organizer's events and push the current event
//         const orgEvents = eventsWithOrganizerDetails.find(ev=>ev.userName===organizerName);
//         if(orgEvents){
//             orgEvents.allEvents.push(event);
//         }
//     }
//     console.log(eventsWithOrganizerDetails);
//     res.json({
//         success:true,
//         message:"Events retrieved successfully",
//         data:(eventsWithOrganizerDetails.length===0)?"No Organizers posted hackathons":eventsWithOrganizerDetails
//     });
// })

//--------------------------------------------------------------------------------------------------

// fully optimized approach - efficient
studentRouter.get("/event/get",requireLogin,verifyRole("student"),async (req, res) => {
        const [organizers, events] = await Promise.all([
            Organizer.find(),
            Event.find()
        ]);

        const organizerMap = new Map();

        for (const org of organizers) {
            organizerMap.set(String(org.id), {
                userName: org.userName,
                organization: org.organization,
                allEvents: []
            });
        }

        for (const event of events) {
            const orgEvents = organizerMap.get(
                String(event.organizerId)
            );
            if (orgEvents) {
                orgEvents.allEvents.push(event);
            }
        }

        const eventsWithOrganizerDetails = Array.from(organizerMap.values());

        res.json({
            success: true,
            message: "Events retrieved successfully",
            data: (eventsWithOrganizerDetails.length===0)?"No Organizers posted hackathons":eventsWithOrganizerDetails
        });
    }
);


// individual - team member --