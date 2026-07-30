import {test,describe} from 'node:test'
import assert from 'node:assert/strict'
import{postBenefitBody,postBudet} from './routes/schema.js'
import {z} from 'zod' 



describe(postBenefitBody,()=>{
   test('Check for missing values',()=>{
     const body = {
    unit:'kod',
    benefitType:'giftcard',
    details:{any:'s'},
    budgetApproved:true,}
    const result = postBenefitBody.safeParse(body)
    assert.deepStrictEqual(result.success,false)

   })
   test('Check Type mismatch',()=>{
     const body = {
    unit:1,
    benefitType:'giftcard',
    details:{any:'s'},
    decisionReason:'o',
    budgetApproved:true,}
    const result = postBenefitBody.safeParse(body)
    assert.deepStrictEqual(result.success,false)

   })
   test('Verification of accurate data',()=>{
    const body = {
    unit:'a',
    benefitType:'giftcard',
    details:{any:'s'},
    decisionReason:'o',
    budgetApproved:true,}
    const result = postBenefitBody.safeParse(body)
    assert.deepStrictEqual(result.success,true)

   })


})


describe('postBudetSchema',()=>{
    test('Error checking for invalid input values',()=>{
         const body = {
            unit:'kod',
            benefitType:'gggg',
            month:'q',
            allocatedAmount:100}
        const result = postBenefitBody.safeParse(body)
        assert.deepStrictEqual(result.success,false)

        
    
})
test('Verification of accurate data',()=>{
         const body = {
            unit:'kod',
            benefitType:'giftcard',
            month:'q',
            allocatedAmount:100}
        const result = postBenefitBody.safeParse(body)
        assert.deepStrictEqual(result.success,false)

        
    
})
})
