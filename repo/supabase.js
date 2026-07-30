import {supabase} from '../conection/supabase.js'




export function Repo(){
   async function  baseCreate(body) {
    return await supabase.from('budget').insert(body).select().single()}

   async function selectuser(body) {
    return await supabase.from('budget').select().match({unit:body.unit,benfitType:body.benfitType,month:body.month})}




  return{baseCreate,selectuser}

}





