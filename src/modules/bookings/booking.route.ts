import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";
import validate from "../../middleware/validate.middleware";
import { createBookingSchema } from "./booking.validation";

const router = Router();

router.post('/',auth(USER_ROLE.attendee, USER_ROLE.organizer),validate(createBookingSchema),bookingController.bookEvent);
router.get('/',auth(),bookingController.getUserBookings);
router.patch('/:id/cancel',auth(),bookingController.cancelBooking)

export const bookingRoute = router;