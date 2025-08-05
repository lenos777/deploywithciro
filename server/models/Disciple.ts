import mongoose, { Document, Model, Schema } from "mongoose";

export interface IDisciple extends Document {
  fullName?: string;
  about?: string;

  img?: string;
  yutuq?: { sana?: string; yutuq?: string }[];
  skills?: number[];
}

const DiscipleSchema = new Schema<IDisciple>({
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

export const Disciple: Model<IDisciple> = mongoose.models.Disciple || mongoose.model<IDisciple>("Disciple", DiscipleSchema);