import "express-session";

declare module 'express-session'{
    interface sessionData{
        formData: {
            fullName: string;
            email: string;
            dob: string;
            timezone: string;
        };
    }
}