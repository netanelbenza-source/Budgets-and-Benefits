import {z} from 'zod'



export const postBenefitBody = z.object({
    unit:z.string(),
    benefitType:z.enum(['giftcard','diningHall']),
    details:z.record(z.any()),
    decisionReason:z.string(),
    budgetApproved:z.boolean(),
    startData:z.string().optional()
})


export const postBenefitparams = z.object({
    solderid:z.coerce.number().int()
})


export const patchBenefitBody = z.object({
    benefitType:z.enum(['giftcard','diningHall']),
    details:z.record(z.any()),
    decisionReason:z.string(),
    budgetApproved:z.boolean(),
    decisionDate:z.string().optional()
})







