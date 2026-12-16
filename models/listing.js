const mongoose = require("mongoose");
const Schema   = mongoose.Schema ;

const listingSchema = Schema({
    title : {
        type : String ,
        required : true ,   
    },
    description :String ,
    image :{ 
        type : String ,
        default :"https://images.unsplash.com/photo-1585572336833-4f34f2101c18?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" ,
        set : (v) => v === "" ? 
        "https://images.unsplash.com/photo-1585572336833-4f34f2101c18?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" : v ,
    },
    price : Number ,
    location : String ,
    country : String ,
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports= Listing ;