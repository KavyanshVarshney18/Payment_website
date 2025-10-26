const mongoose = require('mongoose');
// Connect to MongoDB

mongoose.connect('mongodb+srv://admin:kavya@cluster0.ouamotd.mongodb.net/paytm');



const UserSchema = new mongoose.Schema({
    // Schema definition here
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    firstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,
    },
});


const AccountSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true,
    },
    balance: Number,
})


const User = mongoose.model('User', UserSchema);
const Account = mongoose.model('Account',AccountSchema);

module.exports ={
    User,
    Account,    
}