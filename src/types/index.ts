
export type TResponse <T>= {
    statusCode: number;
    success: boolean;
    message: string;
    data?: T;
    errors?: any;
}

export type Role = "organizer" | "attendee";
