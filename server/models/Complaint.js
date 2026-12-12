const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(

{

   studentName: {
    type: String,
    required: true,
},
    college:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"College",

        required:true

    },

    session:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Session",

        required:true

    },

    complaintType:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Complain",

        required:true

    },

    description:{

        type:String,

        required:true

    },

    document:{

        type:String,

        default:""

    },

    status:{

        type:String,

        enum:["Pending","Not Processed","Closed"],

        default:"Pending"

    }

},

{

timestamps:true

}

);

module.exports=mongoose.model("Complaint",complaintSchema);