import { z } from "zod";

export const User = z.object({
  name: z.string().trim().min(2, "Name need 2 or more caracters"),
  email: z.string().trim().email("Need be a email valid"),
  password: z
    .string()
    .trim()
    .min(6, "The password need have 6 or more caracters"),
});
