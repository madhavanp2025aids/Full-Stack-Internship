import bcrypt from 'bcrypt';
const password="hii@123";
async function passwordDemo(){
    const hashedPassword=await bcrypt.hash(password,10);
    console.log("Hashed Password:", hashedPassword);
    console.log("Original Password:", password);

    const isMatch=await bcrypt.compare(password,hashedPassword);
    console.log("Password Match:", isMatch);    
    const isWrongMatch=await bcrypt.compare("wrongPassword",hashedPassword);
    console.log("Wrong Password Match:", isWrongMatch);

}
passwordDemo();