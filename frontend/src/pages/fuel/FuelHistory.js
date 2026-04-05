import { Grid, IconButton, InputAdornment, MenuItem } from "@material-ui/core";
import moment from "moment";
import PageTitle from "../../components/PageTitle/PageTitle";
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import fs from "file-saver";
import { getCarList } from "../../Actions/carActions";
import {
  CloudDownload as DownloadIcon,
  Clear as ClearIcon,
} from "@material-ui/icons";
import FuelHistoryTable from "./FuelHistoryTable";
import Widget from "../../components/Widget/Widget";
import { DatePicker, LocalizationProvider } from "@mui/lab";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import { TextField } from "@mui/material";
import { displayDateFormate } from "../../Services/DateFormate";
import { Workbook } from "exceljs";

const FuelHistory = () => {
  const [carFilter, setCarFilter] = useState("");
  const [dateFilter, setDateFilter] = useState(null);

  const dispatch = useDispatch();
  const carList = useSelector((state) => state.carList);
  const { cars, loading } = carList;

  useEffect(() => {
    dispatch(getCarList("", 1, 1000, ""));
  }, [dispatch]);

  // Aggregate all fuel data from all cars
  const allFuelData = useMemo(() => {
    if (!cars || cars.length === 0) return [];
    const data = [];
    cars.forEach((c) => {
      c.fuelMaintenance?.forEach((fuel) => {
        data.push({
          ...fuel,
          carId: c._id,
          carName: c.carName,
          carNumber: c.carNumber,
        });
      });
    });
    data.sort((a, b) =>
      moment(b?.date, "DD-MM-YYYY").diff(moment(a?.date, "DD-MM-YYYY")),
    );
    return data;
  }, [cars]);

  // Filter fuel data based on car and date filters
  const filteredFuel = useMemo(() => {
    return allFuelData.filter((fuel) => {
      if (carFilter && fuel.carId !== carFilter) return false;
      if (dateFilter) {
        const fuelDate = moment(fuel.date).format("YYYY-MM-DD");
        const filterDate = moment(dateFilter).format("YYYY-MM-DD");
        if (fuelDate !== filterDate) return false;
      }
      return true;
    });
  }, [allFuelData, carFilter, dateFilter]);

  const selectedCar = useMemo(() => {
    if (!carFilter || !cars) return null;
    return cars.find((c) => c._id === carFilter);
  }, [carFilter, cars]);

  const exportToCsv = () => {
    let workbook = new Workbook();
    let totalAmount = 0;
    let totalFuel = 0;
    filteredFuel.forEach((f) => {
      totalAmount += f.amount || 0;
      totalFuel += f.quantity || 0;
    });
    let headers = ["Date", "Car", "Reading", "Amount", "Fuel Qty(liter)"];
    let usersCsv = filteredFuel.reduce((acc, f) => {
      acc.push([
        `${displayDateFormate(f?.date)}`,
        `${f.carName}-${f.carNumber}`,
        `${f?.reading}`,
        `${f?.amount}`,
        `${f?.quantity}`,
      ]);
      return acc;
    }, []);
    let workSheet = workbook.addWorksheet("Fuel Data");
    let titleRow = workSheet.addRow(["Fuel Maintenance"]);
    titleRow.font = {
      name: "Roboto sans-serif",
      family: 4,
      size: 12,
      bold: true,
    };
    workSheet.addRow([]);
    let headerRow = workSheet.addRow(headers);
    headerRow.eachCell((cell) => {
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
    workSheet.getColumn(1).width = 15;
    usersCsv.forEach((d) => workSheet.addRow(d));
    workSheet.addRow([
      " ",
      "Total",
      "",
      `${totalAmount}`,
      `${totalFuel.toFixed(2)}`,
    ]);
    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      fs.saveAs(blob, "Fuel_History.xlsx");
    });
  };

  return (
    <>
      <PageTitle title="Fuel History" />
      <Grid item xs={12}>
        <Widget
          style={{ height: "calc(100vh - 120px)" }}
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
                label="Choose Car"
                variant="outlined"
                size="small"
                select
                value={carFilter}
                onChange={(e) => setCarFilter(e.target.value)}
                style={{ minWidth: 220 }}
                SelectProps={{
                  MenuProps: {
                    anchorOrigin: { vertical: "bottom", horizontal: "left" },
                    transformOrigin: { vertical: "top", horizontal: "left" },
                    PaperProps: { style: { maxHeight: 300, marginTop: 4 } },
                  },
                }}
                InputProps={{
                  endAdornment: carFilter ? (
                    <InputAdornment position="end" style={{ marginRight: 16 }}>
                      <IconButton
                        size="small"
                        onClick={() => setCarFilter("")}
                        style={{ padding: 2 }}
                      >
                        <ClearIcon style={{ fontSize: 18 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                }}
              >
                <MenuItem value="">All Cars</MenuItem>
                {cars?.map((c) => (
                  <MenuItem value={c._id} key={c._id}>
                    {c.carName + " - " + c.carNumber}
                  </MenuItem>
                ))}
              </TextField>

              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Date"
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
                  onChange={(newValue) => setDateFilter(newValue)}
                />
              </LocalizationProvider>

              <IconButton onClick={exportToCsv} style={{ marginLeft: "auto" }}>
                <DownloadIcon />
              </IconButton>
            </div>
          }
          upperTitle
          noBodyPadding
        >
          <FuelHistoryTable
            carFuel={filteredFuel}
            loading={loading}
            car={selectedCar}
          />
        </Widget>
      </Grid>
    </>
  );
};

export default FuelHistory;
