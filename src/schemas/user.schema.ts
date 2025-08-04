import * as z from 'zod'


export const signUpSchema = z.object({
  email: z.string()
    .min(1, "Email is required")
    .email("Please enter a valid email"),
  username: z.string()
    .min(1, "Username is required")
    .min(3, "Username must be at least 3 characters"),
  password: z.string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
    email: z.string().min(6).max(20),
    password: z.string().min(6).max(12)
})


export type signUpType = z.infer<typeof signUpSchema>
export type logInType = z.infer<typeof loginSchema>
