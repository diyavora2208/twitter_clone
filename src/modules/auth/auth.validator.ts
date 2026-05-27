import { z } from 'zod';
import { UserRepository } from '../user/user.repository';

const userRepo = new UserRepository();

//server side validation for first half of registration
export const registerFirstPageSchema = z.object({
    fullName: z.string().trim().min(3, {message: "Name can't be less than 3 characters"}),
    email: z.string().email("Invalid email")
           .refine(async(email) => {
                const result = await userRepo.findUserByEmail(email);
                return result.length == 0;
           }, {message: "Email already exist"}),
    dob: z.coerce.date("Date is not selected")
         .max(new Date(), {message: "Date of Birth cannot be in the future"}),
    timezone: z.string().refine((val) => {
        try{
            Intl.DateTimeFormat(undefined, { timeZone: val });
            return true;
        }
        catch{
            return false;
        }   
    }, {message: "Invalid time zone"})
});

//server side validation for second half of registration (username, password)
export const registerSecondPageSchema = z.object({
    username: z.string().trim()
              .min(3, {message: "Username can't be less than 3 characters"})
              .max(20, {message: "Username too long"})
              .refine(async(username) => {
                    const result = await userRepo.findUserByUsername(username);
                    return result.length == 0;
              }, {message: "username already exist, try a different one"}),
    password: z.string().trim()
              .min(8, {message: "Password must be at least 8 characters long"})
              .max(20, {message: "Password must be less than 20 characters"})
              .regex(/[A-Z]/, {message: "Password must contain at least one uppercase letter"})
              .regex(/[a-z]/, {message: "Password must contain at least one lowercase letter"})
              .regex(/[0-9]/, {message: "Password must contain at least one digit"})
              .regex(/[^a-zA-Z0-9]/, {message: "Password must contain at least one special character"}),
    confirmPassword: z.string().trim()
})
.refine((data) => data.password === data.confirmPassword, {
    message: "Password and confirm password must be same",
    path: ["confirmPassword"]
});


export const resetPasswordSchema = z.object({
    password: z.string().trim()
              .min(8, {message: "Password must be at least 8 characters long"})
              .max(20, {message: "Password must be less than 20 characters"})
              .regex(/[A-Z]/, {message: "Password must contain at least one uppercase letter"})
              .regex(/[a-z]/, {message: "Password must contain at least one lowercase letter"})
              .regex(/[0-9]/, {message: "Password must contain at least one digit"})
              .regex(/[^a-zA-Z0-9]/, {message: "Password must contain at least one special character"}),
    confirmPassword: z.string().trim()
})
.refine((data) => data.password === data.confirmPassword, {
    message: "Password and confrim password must be same",
    path: ["confirmPassword"]
});

