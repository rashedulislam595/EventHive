import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";
import validate from "../../middleware/validate.middleware";
import { createEventSchema } from "./event.validation";

const router = Router();

router.post('/',auth(USER_ROLE.organizer),validate(createEventSchema), eventController.createEvent)
router.get('/',eventController.getAllEvent)
router.get('/:id',eventController.getSingleEvent);

export const eventRoute = router;