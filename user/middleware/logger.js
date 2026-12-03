const logger=(req,res,next)=>{
    console.log("Logger Middleware executed");
    console.log("Request Method:", req.method);
    console.log("Request URL:", req.originalUrl);
    
    next();
}
console.log("Logger Middleware loaded successfully");
export default logger;
     