import React, { useEffect, useState, useMemo } from "react";
import fs from "file-saver";
import moment from "moment";
import { Search as SearchIcon, Clear as ClearIcon } from "@material-ui/icons";
import { Workbook } from "exceljs";
import PageTitle from "../../components/PageTitle/PageTitle";
import Widget from "../../components/Widget/Widget";
import { Grid, IconButton, MenuItem, InputAdornment } from "@material-ui/core";
import ExpenseTable from "./ExpenseTable";
import { TextField } from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/lab";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import { CloudDownload as DownloadIcon } from "@material-ui/icons";
import { displayDateFormate } from "../../Services/DateFormate";
import { useDispatch, useSelector } from "react-redux";
import { getExpense } from "../../Actions/expenseActions";

const ExpenseList = () => {
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("submitted");
  const [typeFilter, setTypeFilter] = useState("");
  const [dateFilter, setDateFilter] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const expenseList = useSelector((state) => state.expenseList);
  const { loading, expenses, totalCount } = expenseList;

  const updateDepartment = useSelector((state) => state.updateDepartment);
  const { success } = updateDepartment;

  useEffect(() => {
    const dateStr = dateFilter ? moment(dateFilter).format("YYYY-MM-DD") : "";
    dispatch(
      getExpense(keyword, currentPage, 10, statusFilter, typeFilter, dateStr),
    );
  }, [dispatch, keyword, currentPage, statusFilter, typeFilter, dateFilter]);

  const expenseTypes = useMemo(() => {
    if (!expenses) return [];
    const types = [
      ...new Set(expenses.map((ex) => ex.expenseType).filter(Boolean)),
    ];
    return types.sort();
  }, [expenses]);

  const exportToCsv = () => {
    let workbook = new Workbook();
    let title = `${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "} ${" "}${" "} ${" "} ${" "} ${" "} ${"Driver Expenses"}${" "}`;

    let headers = [
      "Driver",
      "Date",
      "Expense Type",
      "Department",
      "Expense Amount",
    ];

    let usersCsv = expenses?.reduce((acc, ex, i) => {
      if (ex.status === "accepted") {
        acc.push([
          `${ex.driver.firstName} ${ex.driver.lastName}`,
          `${displayDateFormate(ex.date)}`,
          `${ex.expenseType.toString().replace(",", " ")}`, // `${ex.expenseType}`,,
          `${ex.department === "" ? "-" : ex.department}`,
          `${ex.expenseAmount}`,
        ]);
      }
      return acc;
    }, []);

    let workSheet = workbook.addWorksheet("Expense Data");

    let titleRow = workSheet.addRow([title]);
    titleRow.font = {
      name: "Roboto sans-serif",
      family: 4,
      size: 12,
      bold: true,
    };

    workSheet.addRow([]);

    const driverCol = workSheet.getColumn(1);
    const dateCol = workSheet.getColumn(2);
    const tripCol = workSheet.getColumn(3);
    const departmentCol = workSheet.getColumn(4);

    driverCol.width = 20;
    dateCol.width = 15;
    tripCol.width = 30;
    departmentCol.width = 30;

    let headerRow = workSheet.addRow(headers);
    headerRow.eachCell((cell, number) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFFFFF00" },
        bgColor: { argb: "FF0000FF" },
      };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    usersCsv.forEach((d) => {
      let row = workSheet.addRow(d);
      let qty = row.getCell(5);
    });

    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      fs.saveAs(blob, `Expense_List.xlsx`);
    });
  };

  return (
    <>
      <PageTitle title="Expenses List" />
      <Grid item xs={12}>
        <Widget
          style={{
            height: "calc(100vh - 120px)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
          header={
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                width: "100%",
                flexWrap: "wrap",
              }}
            >
              <TextField
                label="Search"
                placeholder="Name, status, etc..."
                variant="outlined"
                size="small"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setCurrentPage(1);
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon style={{ color: "#999", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: keyword ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setKeyword("")}
                        style={{ padding: 2 }}
                      >
                        <ClearIcon style={{ fontSize: 18 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                }}
                style={{ minWidth: 220 }}
              />

              <TextField
                label="Status"
                variant="outlined"
                size="small"
                select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                style={{ minWidth: 180 }}
                SelectProps={{
                  MenuProps: {
                    anchorOrigin: { vertical: "bottom", horizontal: "left" },
                    transformOrigin: { vertical: "top", horizontal: "left" },
                    PaperProps: { style: { maxHeight: 300, marginTop: 4 } },
                  },
                }}
                InputProps={{
                  endAdornment: statusFilter ? (
                    <InputAdornment position="end" style={{ marginRight: 16 }}>
                      <IconButton
                        size="small"
                        onClick={() => setStatusFilter("")}
                        style={{ padding: 2 }}
                      >
                        <ClearIcon style={{ fontSize: 18 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="submitted">Submitted</MenuItem>
                <MenuItem value="accepted">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </TextField>

              <TextField
                label="Type"
                variant="outlined"
                size="small"
                select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setCurrentPage(1);
                }}
                style={{ minWidth: 180 }}
                SelectProps={{
                  MenuProps: {
                    anchorOrigin: { vertical: "bottom", horizontal: "left" },
                    transformOrigin: { vertical: "top", horizontal: "left" },
                    PaperProps: { style: { maxHeight: 300, marginTop: 4 } },
                  },
                }}
                InputProps={{
                  endAdornment: typeFilter ? (
                    <InputAdornment position="end" style={{ marginRight: 16 }}>
                      <IconButton
                        size="small"
                        onClick={() => setTypeFilter("")}
                        style={{ padding: 2 }}
                      >
                        <ClearIcon style={{ fontSize: 18 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                }}
              >
                <MenuItem value="">All</MenuItem>
                {expenseTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>

              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Date Submitted"
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      size="small"
                      style={{ minWidth: 180 }}
                      InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                          <>
                            {dateFilter && (
                              <InputAdornment position="end">
                                <IconButton
                                  size="small"
                                  onClick={() => setDateFilter(null)}
                                  style={{ padding: 2 }}
                                >
                                  <ClearIcon style={{ fontSize: 18 }} />
                                </IconButton>
                              </InputAdornment>
                            )}
                            {params.InputProps?.endAdornment}
                          </>
                        ),
                      }}
                    />
                  )}
                  inputFormat="dd/MM/yyyy"
                  value={dateFilter}
                  onChange={(newValue) => {
                    setDateFilter(newValue);
                    setCurrentPage(1);
                  }}
                />
              </LocalizationProvider>

              <IconButton onClick={exportToCsv} style={{ marginLeft: "auto" }}>
                <DownloadIcon />
              </IconButton>
            </div>
          }
          upperTitle
          noBodyPadding
          // bodyClass={classes.tableWidget}
        >
          <ExpenseTable
            expenses={expenses}
            loading={loading}
            page={currentPage}
            onPageChange={setCurrentPage}
            totalCount={totalCount}
          />
        </Widget>
      </Grid>
    </>
  );
};

export default ExpenseList;
