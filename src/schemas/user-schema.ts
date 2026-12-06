import { z } from "zod";

export const User = z.object({
    name: z.string().min(2, "Name need 2 or more caracters").trim(),
    email: z.email("Need be a email valid").trim(),
    password: z.string().min(6, "The password need have 6 or more caracters").trim()
})