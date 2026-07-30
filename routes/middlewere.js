

export function ReturnMiddlewre(schema,request){
    return (req,res,next)=>{
        const result = schema.safeParse(req[request])
        if (! result.success){
            console.log(12222222)
            const err = new Error(result.error.format())
            err.status = 400
            return next(err)
        }

        req[request] = result.data
        next()
        return
    }

}
