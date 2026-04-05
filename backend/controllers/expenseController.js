import asyncHandler from "express-async-handler";
import moment from "moment";
import Driver from "../models/driverModel.js";
import Expense from "../models/expenseModel.js";

const addJourneyExpense = asyncHandler(async (req, res) => {
  const driverId = req.params.id;
  const {
    date,
    expenseType,
    expenseReceiptImage,
    expenseAmount,
    expenseRemark,
  } = req.body;

  const driverData = await Driver.findById(driverId);

  const expense = await Expense.create({
    date,
    driverId: driverId,
    driver: driverData,
    expenseType,
    expenseReceiptImage,
    expenseAmount,
    expenseRemark,
    status: "pending",
  });

  if (expense) {
    res.json(expense);
  } else {
    res.status(401).json({
      type: "Error",
      message: "Cannot add expense..!",
    });
  }
});

const updateExpense = asyncHandler(async (req, res) => {
  const expenseStatus = req.body;
  const expenseUp = await Expense.findById(req.params.id);
  const driver = await Driver.findById(expenseStatus.driverId);

  if (expenseUp) {
    expenseUp.date = expenseStatus.expense.date;
    expenseUp.driver = driver;
    expenseUp.department = expenseStatus.expense.department;
    expenseUp.driverId = expenseStatus.driverId;
    expenseUp.expenseType = expenseStatus.expense.expenseType;
    expenseUp.expenseReceiptImage = expenseStatus.expense.expenseReceiptImage;
    expenseUp.expenseAmount = expenseStatus.expense.expenseAmount;
    expenseUp.expenseRemark = expenseStatus.expense.expenseRemark;
    expenseUp.status = expenseStatus.status;

    const updated = await expenseUp.save();
  } else {
    res.status(404);
    throw new Error("Expense not Found");
  }
  res.status(201).json(expenseUp);
});

const getExpenseById = asyncHandler(async (req, res) => {
  const start = req.query.startDate;
  const end = req.query.endDate;

  let expenseArr;

  if (start !== "" && end !== "") {
    expenseArr = await Expense.find({
      driverId: req.params.id,
      date: {
        $gte: moment(start).toISOString(),
        $lte: moment(end).toISOString(),
      },
    });
  } else {
    expenseArr = await Expense.find({
      $or: [{ driverId: req.params.id }],
    });
  }

  if (expenseArr) {
    let expenseArr2 = [];
    expenseArr.map((ex) => {
      expenseArr2.push(ex);
    });

    res.json(expenseArr2);
  } else {
    res.status(404);
    throw new Error("Expense not found");
  }
});

const updateExpenseDepartment = asyncHandler(async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  const driver = await Driver.findById(expense.driverId);

  if (expense) {
    expense.date = expense.date;
    expense.driver = driver;
    expense.department = req.query.department;
    expense.driverId = expense.driverId;
    expense.expenseType = expense.expenseType;
    expense.expenseReceiptImage = expense.expenseReceiptImage;
    expense.expenseAmount = expense.expenseAmount;
    expense.expenseRemark = expense.expenseRemark;
    expense.status = expense.status;

    const updated = await expense.save();
  } else {
    res.status(404);
    throw new Error("Expense not Found");
  }
  res.status(201).json(expense);
});

const getExpense = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.pageSize) || 10;
  const page = Number(req.query.page) || 1;
  const start = req.query.startDate;
  const end = req.query.endDate;

  const conditions = [];

  if (req.query.keyword) {
    conditions.push({
      $or: [
        { "driver.firstName": new RegExp(req.query.keyword, "i") },
        { "driver.lastName": new RegExp(req.query.keyword, "i") },
      ],
    });
  }

  if (req.query.status) {
    const statusValue =
      req.query.status === "submitted" ? "pending" : req.query.status;
    conditions.push({ status: statusValue });
  }

  if (req.query.expenseType) {
    conditions.push({ expenseType: req.query.expenseType });
  }

  if (start && start !== "" && end && end !== "") {
    conditions.push({
      date: {
        $gte: moment(start).toISOString(),
        $lte: moment(end).toISOString(),
      },
    });
  } else if (req.query.date && req.query.date !== "") {
    const dayStart = moment(req.query.date).startOf("day").toISOString();
    const dayEnd = moment(req.query.date).endOf("day").toISOString();
    conditions.push({ date: { $gte: dayStart, $lte: dayEnd } });
  }

  const filter = conditions.length > 0 ? { $and: conditions } : {};

  const totalCount = await Expense.countDocuments(filter);
  const expenses = await Expense.find(filter)
    .sort({ date: -1 })
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({
    expenses,
    page,
    pages: Math.ceil(totalCount / pageSize),
    totalCount,
  });
});

const deleteExpenseById = asyncHandler(async (req, res) => {
  const expenseId = req.params.id;
  const expense = await Expense.findById(expenseId);

  if (expense) {
    await expense.remove();
    res.json({ message: "Expense Removed" });
  } else {
    res.status(401).json({
      type: "Error",
      message: "Cannot find expense..!",
    });
  }
});

export {
  addJourneyExpense,
  getExpense,
  updateExpense,
  getExpenseById,
  updateExpenseDepartment,
  deleteExpenseById,
};
