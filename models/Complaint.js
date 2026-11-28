import mongoose from 'mongoose';

const TransactionSchema = new mongoose.Schema({
  bankName: String,
  senderAccountOrUpi: String,
  receiverAccountOrUpi: String,
  utrNumber: String,
  amount: String,
  date: String,
});

const EvidenceFileSchema = new mongoose.Schema({
  name: String,
  size: String,
  type: String,
  category: String,
  status: {
    type: String,
    default: 'Verified',
  },
});

const StatusTimelineSchema = new mongoose.Schema({
  step: Number,
  title: String,
  date: String,
  desc: String,
  done: Boolean,
});

const ComplaintSchema = new mongoose.Schema(
  {
    ackNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    // Complainant Details
    complainantName: { type: String, required: true },
    complainantPhone: { type: String, required: true },
    complainantEmail: String,
    complainantAddress: String,
    complainantCity: String,
    complainantState: String,
    nearestPoliceStation: String,

    // Incident Details
    category: { type: String, required: true },
    incidentDate: String,
    incidentTime: String,
    platform: String,
    totalLossAmount: String,
    currency: { type: String, default: 'INR' },

    // Suspect Details
    suspectName: String,
    suspectPhone: String,
    suspectEmail: String,
    suspectUpiId: String,
    suspectBankAccount: String,
    suspectBankIfsc: String,
    suspectSocialHandle: String,
    suspectWebsite: String,

    // Financial & Evidence
    transactions: [TransactionSchema],
    evidenceFiles: [EvidenceFileSchema],

    // Narrative
    incidentDescription: String,
    actionsTakenSoFar: String,

    // Investigation status managed by IO
    stage: {
      type: Number,
      default: 1, // 1: Token Issued, 2: IO Assigned, 3: Bank Notice Sent, 4: Forensics, 5: Court FIR Lodged
    },
    bankNoticeIssued: {
      type: Boolean,
      default: false,
    },
    frozenAmount: {
      type: String,
      default: '₹0 (Pending Notice)',
    },
    investigationOfficer: {
      type: String,
      default: 'Inspector Vikram Sharma (Cyber Crime Headquarters)',
    },
    timeline: [StatusTimelineSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Complaint || mongoose.model('Complaint', ComplaintSchema);
