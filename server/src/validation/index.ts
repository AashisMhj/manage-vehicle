import * as z from "zod"

export const VehicleValidationSchema = z.object({
    model: z.string(),
    vehicle_number_plate: z.string()
})

