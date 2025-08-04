import mongoose from "mongoose";

const Schema = mongoose.Schema;

const StudentSchema = new Schema({
  name: {
    type: String,
    unique: true,
  },
  attendance: Number,
  grades: [Number],
});

const StudentModel = mongoose.model("student", StudentSchema);

export default StudentModel;
