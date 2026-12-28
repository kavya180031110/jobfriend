import { z } from "zod";

export const MIN_PASSING_YEAR = 1950;
export const MAX_PASSING_YEAR = new Date().getFullYear() + 5;

//Experience block
//Defining the rules
export const ExperienceSchema = z
  .object({
    kind: z.enum(["experience", "project"]),
    name: z.string().min(1),
    role: z.string().min(1),
    about: z.string().min(1),
    startDate: z.string().min(1),
    endDate: z.string().optional(),
    isCurrent: z.boolean().optional(),
  })
  .refine((experience) => experience.isCurrent || !!experience.endDate, {
    message: "Add an end date or tick 'Currently working'",
    path: ["endDate"],
  })
  .refine(
    (experience) =>
      !experience.endDate || experience.endDate >= experience.startDate,
    {
      message: "End date can't be before the start date",
      path: ["endDate"],
    },
  );

//To ensure everyone knows what an experience actually looks like
export type Experience = z.infer<typeof ExperienceSchema>;

//Certificate block
export const CertificateSchema = z
  .object({
    name: z.string().min(1),
    date: z.string().min(1),
    expiryDate: z.string().optional(),
    link: z.url().optional().or(z.literal("")),
  })
  .refine(
    (certificate) =>
      !certificate.expiryDate || certificate.expiryDate >= certificate.date,
    {
      message: "Expiry date can't be before the certificate date",
      path: ["expiryDate"],
    },
  );

export type Certificate = z.infer<typeof CertificateSchema>;

//Education block
export const EducationSchema = z
  .object({
    qualification: z.string().min(1),
    score: z.coerce.number().positive(),
    outOf: z.coerce.number().positive(),
    instituteName: z.string().min(1),
    passingYear: z.coerce
      .number()
      .int()
      .min(MIN_PASSING_YEAR)
      .max(MAX_PASSING_YEAR),
  })
  .refine((education) => education.score <= education.outOf, {
    message: "Score can't be more than out of",
    path: ["score"],
  });

export type Education = z.infer<typeof EducationSchema>;
