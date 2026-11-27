
import { z } from 'zod'

const questSchema = z.object({
  title: z
    .string()
    .trim()
    .min(4, "Quest title must have at least 4 characters")
    .max(40, "Quest title should not exceed 40 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must have at least 10 characters"),

  category: z.enum(["JavaScript", "Python", "React"], {
    message: "Select a valid category",
  }),

  difficulty: z.enum(["Easy", "Medium", "Hard"], {
    message: "Select a difficulty",
  }),

  xp: z
    .number()
    .int("XP must be a whole number")
    .min(10, "Minimum XP is 10")
    .max(500, "Maximum XP is 500"),
})

export default questSchema
