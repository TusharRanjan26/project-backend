class apiResponse{
    constructor(message = "success",statusCode,data){
        this.message = message,
        this.data = data,
        this.statusCode=statusCode,
        this.success = statusCode < 400

    }
}

// http response statusCodes -> look it up