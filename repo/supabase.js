import {supabase} from '../conection/supabase.js'




export function Repo(){
   async function  baseCreate(body) {
    return await supabase.from('budget').insert(body).select().single()}

   async function selectuser(body) {
    return await supabase.from('budget').select().match(body)}


   async function selectuserformspendtransaction(body) {
    return await supabase.from('spend transaction').select().match(body)} 




  return{baseCreate,selectuser,selectuserformspendtransaction}

}








