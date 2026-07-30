import {string, z} from 'zod'



export const postBenefitBody = z.object({
    unit:z.string(),
    benefitType:z.enum(['giftcard','diningHall']),
    details:z.record(z.any()),
    decisionReason:z.string(),
    budgetApproved:z.boolean(),
    startData:z.string().optional()
})


export const Benefitparams = z.object({
    solderid:z.coerce.number().int()
})


export const patchBenefitBody = z.object({
    benefitType:z.enum(['giftcard','diningHall']),
    details:z.record(z.any()),
    decisionReason:z.string(),
    budgetApproved:z.boolean(),
    decisionDate:z.string().optional()
})



export const postBudet = z.object({
    unit:z.string(),
    benfitType:z.enum(['giftcard','diningHall']),
    month:z.string(),
    allocatedAmount:z.number()


})



export const getBudet = z.object({
    unit:z.string().optional(),
    month:z.string().optional(),
    benefitType:z.string().optional()
})







