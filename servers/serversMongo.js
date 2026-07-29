


export function GetRepo(repo){
    async function postSolder(record){
        const{id,record} = record
        const isfind = repo.FindUserById(id)
        if (! isfind === null){
            const err = new Error('A benefit is already registered for this soldier')
            err.status = 409
            return err
        }


    }


return {postSolder}}