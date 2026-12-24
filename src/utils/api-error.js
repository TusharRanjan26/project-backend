class apiError extends Error{
    constructor(
        message = "something went wrong",
        statusCode,
        error = [],
        statck = ""
    ){
        super(message),
        this.success = false,
        this.message = "",
        this.data = null,
        this.statusCode = statusCode,
        this.errors = errors

        if(statck){
            this.stack = statck
        }else{
            Error.captureStackTrace(this, this.constructor)
        }
        
    }
}

export {apiError}