import mongoose from "mongoose";
const { Schema, model, models } = mongoose;

const DiscipleSchema = new Schema({
  fullName: String,
  about: String,
  img: String,
  yutuq: [
    {
      sana: String,
      yutuq: String,
    },
  ],
  skills: [Number],
});

export const Disciple = models.Disciple || model("Disciple", DiscipleSchema); 