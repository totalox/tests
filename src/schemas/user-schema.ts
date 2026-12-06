import { z } from "zod";

export const User = z.object({
<<<<<<< HEAD
    name: z.string().trim().min(2, "Name need 2 or more caracters"),
    email: z.string().trim().pipe(z.email("Need be a email valid")),
    password: z.string().trim().min(6, "The password need have 6 or more caracters")
=======
    name: z.string().min(2, "Name need 2 or more caracters").trim(),
    email: z.email("Need be a email valid").trim(),
    password: z.string().min(6, "The password need have 6 or more caracters").trim()
>>>>>>> 7fe7a123aadf723cf8b1fa94a876f537090fa8c3
})