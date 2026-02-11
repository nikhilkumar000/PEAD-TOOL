import mongoose from "mongoose";

const earningsSchema = new mongoose.Schema(
  {
    symbol: String,
    companyName: String,
    period: String,
    resultType: String,
    announcementDate: Date,
    pdfLink: String
  },
  { timestamps: true }
);

earningsSchema.index({ symbol: 1, period: 1 }, { unique: true });

export default mongoose.model("Earnings", earningsSchema);
