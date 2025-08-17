import z from "zod";
import {  IsActive, Role } from "./user.interface";

export const createUserZodSchema = z.object({
        name: z.string({
            invalid_type_error: "Name must be string"
        }).min(2, { message: "Name too short. Minimum 2 character long" })
            .max(50, { message: "Name too long" }),

        email: z
        .string({invalid_type_error:"Email must be string"})
        .email({message:"Invalid email format."})
        .min(5,{message:"Email must be at least 5 character long"})
        .max(100,{message:"Email cannot extend 100 character "}),
       
        
        password: z.string().min(8).regex(/^(?=.*[A-Z])/, {
            message: "Password mast contain at least 1 uppercase"
        }).regex(/^(?=.*[!@#$%^&*])/, {
            message: "Password mast contain at least 1 special character."
        }).regex(/^(?=.*\d)/, {
            message: "Password mast contain at least 1 number"
        })
        ,
        phone: z.string().regex(/^01[3-9]\d{8}$/, {
            message: "Invalid Bangladeshi phone number",
        }).optional(),

        address: z.string()
            .min(5, { message: "Address must be at least 5 characters long" })
            .max(200, { message: "Address must be less than 200 characters" })
            .optional()


    })


export const UpdateUserZodSchema = z.object({
        name: z.string({
            invalid_type_error: "Name must be string"
        }).min(2, { message: "Name too short. Minimum 2 character long" })
            .max(50, { message: "Name too long" }).optional(),

       
        password: z.string().min(8).regex(/^(?=.*[A-Z])/, {
            message: "Password mast contain at least 1 uppercase"
        }).regex(/^(?=.*[!@#$%^&*])/, {
            message: "Password mast contain at least 1 special character."
        }).regex(/^(?=.*\d)/, {
            message: "Password mast contain at least 1 number"
        }).optional()
        ,
        phone: z.string().regex(/^01[3-9]\d{8}$/, {
            message: "Invalid Bangladeshi phone number",
        }).optional(),


        role: z
        .enum(Object.values(Role) as [string])
        .optional()
        ,

        isActive: z
        .enum(Object.values(IsActive) as [string])
        .optional()
        ,

        isDeleted: z
        .boolean({invalid_type_error: "isDeleted must be true or false"})
        .optional(),

        isVerified: z
        .boolean({invalid_type_error:"isVerified must be true or false"})
        .optional(),


        address: z.string()
            .min(5, { message: "Address must be at least 5 characters long" })
            .max(200, { message: "Address must be less than 200 characters" })
            .optional()


    })