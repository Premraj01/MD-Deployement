import mongoose from "mongoose";

const carSchema = mongoose.Schema({
  carName: {
    type: String,
  },
  carNumber: {
    type: String,
  },
  carImage: {
    type: String,
  },
  carRCTCNo: {
    type: String,
  },
  carRCTCImage: {
    type: String,
  },
  RCNumber: {
    type: String,
  },
  RCBookImage: {
    type: String,
  },
  PUCNumber: {
    type: String,
  },
  PUCImage: {
    type: String,
  },
  PUCStartDate: {
    type: String,
  },
  PUCEndDate: {
    type: String,
  },
  insuranceNumber: {
    type: String,
  },
  insuranceImage: {
    type: String,
  },
  insuranceStartDate: {
    type: String,
  },
  insuranceEndDate: {
    type: String,
  },
  carFitnessImage: {
    type: String,
  },
  carFitnessStartDate: {
    type: String,
  },
  carFitnessEndDate: {
    type: String,
  },
  carPurchaseInvoice: {
    type: String,
  },
  carPurchaseInvoiceDate: {
    type: String,
  },
  carStatus: {
    type: Boolean,
    default: false, //false => free(inActive) , true => busy(active)
    required: true,
  },
  reading: [
    {
      date: {
        type: Date,
      },
      startReading: {
        type: Number,
      },
      endReading: {
        type: Number,
      },
    },
  ],
  fuelMaintenance: [
    {
      maintenanceType: {
        type: String,
      },
      date: {
        type: Date,
      },
      odometerImage: {
        type: String,
      },
      fuelBillReceiptCopyImage: { type: String },
      fuelReceiptImage: {
        type: String,
      },
      reading: {
        type: Number,

        default: 0,
      },
      amount: {
        type: Number,

        default: 0,
      },

      quantity: {
        type: Number,
      },
      time: { type: String },
    },
  ],
  carMaintenance: [
    {
      date: {
        type: Date,
      },
      reading: {
        type: Number,
        default: 0,
      },
      paymentMode: {
        type: String,
      },
      servicingCenterName: {
        type: String,
      },
      CGST: {
        type: Number,
        default: 0,
      },
      invoiceNumber: {
        type: String,
      },
      SGST: {
        type: Number,
        default: 0,
      },
      totalAmount: {
        type: Number,
        default: 0,
      },
      maintenances: [
        {
          type: {
            type: String,
          },

          basicAmount: {
            type: Number,
            default: 0,
          },
          quantity: {
            type: Number,
            default: 1,
          },
        },
      ],
    },
  ],
});

const Car = mongoose.model("Car", carSchema);

export default Car;
