import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
} from "@material-ui/core";
import CountUp from "react-countup";

// styles
import useStyles from "./styles";
import { Search as SearchIcon, Clear as ClearIcon } from "@material-ui/icons";
// components
import Widget from "../../components/Widget/Widget";
import PageTitle from "../../components/PageTitle/PageTitle";
import { Typography } from "../../components/Wrappers/Wrappers";
import JourneyTable from "./components/journeyTable/JourneyTable";
import { useEffect } from "react";
import { getJourneyList } from "../../Actions/journeyActions";
import { getCarList } from "../../Actions/carActions";
import { getDriversList } from "../../Actions/driverActions";
import { Skeleton, TextField, Autocomplete } from "@mui/material";

export default function Dashboard(props) {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("submitted");
  const [driverFilter, setDriverFilter] = useState(null);
  const [carFilter, setCarFilter] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [assignedCar, setAssignedCar] = useState(0);
  const [unAssignedCar, setUnAssignedCar] = useState(0);
  const [occupiedDrivers, setOccupiedDrivers] = useState(0);
  const [freeDrivers, setFreeDrivers] = useState(0);
  const [activeDrivers, setActiveDrivers] = useState(0);

  var classes = useStyles();
  const dispatch = useDispatch();
  const driversList = useSelector((state) => state.driversList);
  const { drivers, loading: driverListLoading } = driversList;
  const carList = useSelector((state) => state.carList);
  const { loading: carListLoading, error: carListError, cars } = carList;
  const journeyList = useSelector((state) => state.journeyList);
  const {
    pendingJourneyCount,
    acceptedJourneyCount,
    rejectedJourneyCount,
    loading,
  } = journeyList;

  useEffect(() => {
    dispatch(getCarList("", 1, 1000, ""));
    dispatch(getDriversList("", 1, 1000, ""));
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      getJourneyList(
        keyword,
        currentPage,
        10,
        statusFilter,
        driverFilter?._id || "",
        carFilter?.carNumber || "",
      ),
    );
  }, [dispatch, keyword, currentPage, statusFilter, driverFilter, carFilter]);

  useEffect(() => {
    if (cars?.length > 0 || drivers?.length > 0) {
      calculateCount();
    }
  }, [cars, drivers]);

  const calculateCount = () => {
    let assignedCarCnt = 0;
    let unAssignedCarCnt = 0;
    cars.map((car) => {
      if (car.carStatus === true) {
        assignedCarCnt++;
      } else {
        unAssignedCarCnt++;
      }
    });
    setAssignedCar(assignedCarCnt);
    setUnAssignedCar(unAssignedCarCnt);

    let occupiedCnt = 0;
    let freeCnt = 0;
    let activeDriverCnt = 0;
    drivers.map((d) => {
      if (d.carId && d.carId.length > 0) {
        occupiedCnt++;
      } else {
        freeCnt++;
      }
      if (d.status === "active") {
        activeDriverCnt++;
      }
    });
    setOccupiedDrivers(occupiedCnt);
    setActiveDrivers(activeDriverCnt);
    setFreeDrivers(freeCnt);
  };

  const driverOptions = useMemo(() => {
    if (!drivers) return [];
    return drivers.map((d) => ({
      _id: d._id,
      label: `${d.firstName} ${d.lastName}`,
    }));
  }, [drivers]);

  const carOptions = useMemo(() => {
    if (!cars) return [];
    return cars.map((c) => ({
      _id: c._id,
      label: `${c.carName} - ${c.carNumber}`,
      carNumber: c.carNumber,
    }));
  }, [cars]);

  return (
    <>
      <PageTitle title="Dashboard" />
      <Grid container spacing={4}>
        <Grid item lg={4} md={4} sm={6} xs={12}>
          {driverListLoading ? (
            <Box height={380} width={60} style={{ borderRadius: "2px" }}>
              <Skeleton
                animation="wave"
                variant="rectangular"
                width={390}
                height={180}
              />
            </Box>
          ) : (
            <>
              <Widget
                title="Drivers"
                upperTitle
                bodyClass={classes.fullHeightBody}
                className={classes.card}
              >
                <div className={classes.visitsNumberContainer}>
                  <Grid container item alignItems={"center"}>
                    <Grid item xs={6}>
                      <Typography size="xl" weight="medium" noWrap>
                        <CountUp end={drivers?.length} duration={1} />
                      </Typography>
                    </Grid>
                  </Grid>
                </div>
                <Grid
                  container
                  direction="row"
                  justify="space-between"
                  alignItems="center"
                >
                  <Grid item xs={4}>
                    <Typography color="text" colorBrightness="secondary" noWrap>
                      Active
                    </Typography>
                    <Typography size="md">
                      {" "}
                      <CountUp end={activeDrivers} duration={1} />
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography color="text" colorBrightness="secondary" noWrap>
                      Free
                    </Typography>
                    <Typography size="md">
                      {" "}
                      <CountUp end={freeDrivers} duration={1} />
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography color="text" colorBrightness="secondary" noWrap>
                      Occupied
                    </Typography>
                    <Typography size="md">
                      {" "}
                      <CountUp end={occupiedDrivers} duration={1} />
                    </Typography>
                  </Grid>
                </Grid>
              </Widget>
            </>
          )}
        </Grid>
        <Grid item lg={4} md={4} sm={6} xs={12}>
          {carListLoading ? (
            <Box>
              {" "}
              <Skeleton variant="rectangular" width={390} height={180} />
            </Box>
          ) : (
            <>
              <Widget
                title="Cars"
                upperTitle
                bodyClass={classes.fullHeightBody}
                className={classes.card}
              >
                <div className={classes.visitsNumberContainer}>
                  <Grid container item alignItems={"center"}>
                    <Grid item xs={12}>
                      <Typography size="xl" weight="medium" noWrap>
                        <CountUp end={cars?.length} duration={1} />
                      </Typography>
                    </Grid>
                  </Grid>
                </div>
                <Grid
                  container
                  direction="row"
                  justify="space-between"
                  alignItems="center"
                >
                  <Grid item xs={4}>
                    <Typography color="text" colorBrightness="secondary" noWrap>
                      Assigned
                    </Typography>
                    <Typography size="md">
                      {" "}
                      <CountUp end={assignedCar} duration={1} />
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography color="text" colorBrightness="secondary" noWrap>
                      unAssigned
                    </Typography>
                    <Typography size="md">
                      {" "}
                      <CountUp end={unAssignedCar} duration={1} />
                    </Typography>
                  </Grid>
                  <Grid item xs={4}></Grid>
                </Grid>
              </Widget>
            </>
          )}
        </Grid>
        <Grid item lg={4} md={4} sm={6} xs={12}>
          {loading ? (
            <Box>
              {" "}
              <Skeleton variant="rectangular" width={390} height={180} />
            </Box>
          ) : (
            <Widget
              title="Pending Trips"
              upperTitle
              bodyClass={classes.fullHeightBody}
              className={classes.card}
            >
              <div className={classes.visitsNumberContainer}>
                <Grid container item alignItems={"center"}>
                  <Grid item xs={12}>
                    <Typography size="xl" weight="medium" noWrap>
                      <CountUp end={pendingJourneyCount} duration={1} />
                    </Typography>
                  </Grid>
                </Grid>
              </div>
              <Grid
                container
                direction="row"
                justify="space-between"
                alignItems="center"
              >
                <Grid item xs={4}>
                  <Typography color="text" colorBrightness="secondary" noWrap>
                    Accepted Trips
                  </Typography>
                  <Typography size="md">
                    <CountUp end={acceptedJourneyCount} duration={1} />
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography color="text" colorBrightness="secondary" noWrap>
                    Rejected Trips
                  </Typography>
                  <Typography size="md">
                    <CountUp end={rejectedJourneyCount} duration={1} />
                  </Typography>
                </Grid>
                <Grid item xs={4}></Grid>
              </Grid>
            </Widget>
          )}
        </Grid>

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

                <Autocomplete
                  options={driverOptions}
                  getOptionLabel={(option) => option.label}
                  value={driverFilter}
                  onChange={(_, newValue) => {
                    setDriverFilter(newValue);
                    setCurrentPage(1);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Driver Name"
                      variant="outlined"
                      size="small"
                      placeholder="Type to search..."
                    />
                  )}
                  style={{ minWidth: 220 }}
                  isOptionEqualToValue={(option, value) =>
                    option._id === value._id
                  }
                />

                <Autocomplete
                  options={carOptions}
                  getOptionLabel={(option) => option.label}
                  value={carFilter}
                  onChange={(_, newValue) => {
                    setCarFilter(newValue);
                    setCurrentPage(1);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Car Number"
                      variant="outlined"
                      size="small"
                      placeholder="Type to search..."
                    />
                  )}
                  style={{ minWidth: 220 }}
                  isOptionEqualToValue={(option, value) =>
                    option._id === value._id
                  }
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
                      anchorOrigin: {
                        vertical: "bottom",
                        horizontal: "left",
                      },
                      transformOrigin: {
                        vertical: "top",
                        horizontal: "left",
                      },
                      PaperProps: {
                        style: { maxHeight: 300, marginTop: 4 },
                      },
                    },
                  }}
                  InputProps={{
                    endAdornment: statusFilter ? (
                      <InputAdornment
                        position="end"
                        style={{ marginRight: 16 }}
                      >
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
              </div>
            }
            upperTitle
            noBodyPadding
          >
            <JourneyTable page={currentPage} onPageChange={setCurrentPage} />
          </Widget>
        </Grid>
      </Grid>
    </>
  );
}
