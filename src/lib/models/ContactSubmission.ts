import mongoose, { Schema, type Model, type Document } from "mongoose";
import {
  ENQUIRY_TYPES,
  SUBMISSION_STATUSES,
  type EnquiryType,
  type SubmissionStatus,
} from "@/lib/validation/contact";

export interface IContactSubmission extends Document {
  referenceCode: string;
  name: string;
  email: string;
  phone?: string;
  enquiryType: EnquiryType;
  partySize?: number;
  preferredDate?: string;
  message: string;
  status: SubmissionStatus;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSubmissionSchema = new Schema<IContactSubmission>(
  {
    referenceCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    enquiryType: {
      type: String,
      required: true,
      enum: ENQUIRY_TYPES,
    },
    partySize: {
      type: Number,
      min: 1,
      max: 60,
    },
    preferredDate: {
      type: String,
      trim: true,
      maxlength: 40,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      required: true,
      enum: SUBMISSION_STATUSES,
      default: "new",
      index: true,
    },
  },
  {
    timestamps: true,
    collection: "contact_submissions",
  }
);

ContactSubmissionSchema.index({ createdAt: -1 });

export const ContactSubmission: Model<IContactSubmission> =
  mongoose.models.ContactSubmission ??
  mongoose.model<IContactSubmission>(
    "ContactSubmission",
    ContactSubmissionSchema
  );
