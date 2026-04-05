import {
  Button,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
} from "@material-ui/core";
import React, { useEffect, useState, useMemo } from "react";
import PageTitle from "../../components/PageTitle/PageTitle";
import Widget from "../../components/Widget/Widget";
import { useDispatch, useSelector } from "react-redux";
import { getCarList } from "../../Actions/carActions";
import { DatePicker, LocalizationProvider } from "@mui/lab";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import { AddCircle as AddIcon, Clear as ClearIcon } from "@material-ui/icons";
import { TextField } from "@mui/material";
import moment from "moment";
import MaintenanceTable from "./MaintenanceTable";
import { Link } from "react-router-dom";

const MaintenanceList = () => {
  const dispatch = useDispatch();
  const [carFilter, setCarFilter] = useState("");
  const [dateFilter, setDateFilter] = useState(null);

  const carList = useSelector((state) => state.carList);
  const { cars, loading } = carList;

  useEffect(() => {
    dispatch(getCarList("", 1, 1000, ""));
  }, [dispatch]);

  // Aggregate all maintenance data from all cars
  const allMaintenanceData = useMemo(() => {
    if (!cars || cars.length === 0) return [];
    const data = [];
    cars.forEach((c) => {
      c.carMaintenance?.forEach((m) => {
        data.push({
          ...m,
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

  // Filter maintenance data
  const filteredMaintenance = useMemo(() => {
    return allMaintenanceData.filter((m) => {
      if (carFilter && m.carId !== carFilter) return false;
      if (dateFilter) {
        const mDate = moment(m.date).format("YYYY-MM-DD");
        const fDate = moment(dateFilter).format("YYYY-MM-DD");
        if (mDate !== fDate) return false;
      }
      return true;
    });
  }, [allMaintenanceData, carFilter, dateFilter]);

  const selectedCar = useMemo(() => {
    if (!carFilter || !cars) return null;
    return cars.find((c) => c._id === carFilter);
  }, [carFilter, cars]);

  return (
    <>
      <PageTitle title="Maintenance List" />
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

              {selectedCar && (
                <Link
                  to={`/app/carMaintenance/add/${selectedCar._id}`}
                  style={{ textDecoration: "none", marginLeft: "auto" }}
                >
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<AddIcon />}
                  >
                    ADD MAINTENANCE
                  </Button>
                </Link>
              )}
            </div>
          }
          upperTitle
          noBodyPadding
        >
          <MaintenanceTable
            maintenanceList={filteredMaintenance}
            car={selectedCar}
            loading={loading}
          />
        </Widget>
      </Grid>
    </>
  );
};

export default MaintenanceList;
