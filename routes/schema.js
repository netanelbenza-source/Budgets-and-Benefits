import {z} from 'zod'


export const postBenefitBody = z.object({
    unit:z.string(),
    benefitType:z.enum(['giftcard','diningHall']),
    details:z.object(),
    decisionReason:z.string(),
    budgetApproved:z.boolean(),
    startData:z.string().optional()
})


export const postBenefitparams = z.object({
    solderId:z.number().int()
})






