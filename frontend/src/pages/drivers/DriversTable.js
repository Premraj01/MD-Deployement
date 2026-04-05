import React, { useState } from "react";
import {
  Paper,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  Table,
  IconButton,
  Slide,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  Grid,
  Chip,
  Link as MuiLink,
} from "@material-ui/core";

import Skeleton from "@mui/material/Skeleton";
import useStyles from "../dashboard/styles";
import { TbEditCircle } from "react-icons/tb";
import {
  RemoveCircleOutline as InactiveIcon,
  HistoryRounded as HistoryIcon,
  MoreHoriz as MoreHorizIcon,
  Edit as EditIcon,
  DirectionsCar as CarIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
} from "@material-ui/icons";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { Divider } from "@material-ui/core";
import { useDispatch, useSelector } from "react-redux";
import { getDriversList, updateDriver } from "../../Actions/driverActions";
import { getCarList, updateCar } from "../../Actions/carActions";
import { displayDateFormate } from "../../Services/DateFormate";
import { Link } from "react-router-dom";
import EditDriverForm from "./Edit/EditDriverForm";
import { getCarDetails } from "../../Actions/carActions";
import { Remove as HorizontalRuleIcon } from "@material-ui/icons";

const displayValue = (value) =>
  value !== undefined && value !== null && value !== "" ? (
    value
  ) : (
    <HorizontalRuleIcon style={{ color: "#bdbdbd", fontSize: 18 }} />
  );

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const DriversTable = ({ page, onPageChange, status }) => {
  const dispatch = useDispatch();

  var classes = useStyles();

  const [dialogue, setDialogue] = useState(false);
  const [driver, setDriver] = useState({});
  const [car, setCar] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuDriver, setMenuDriver] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editDriverId, setEditDriverId] = useState(null);
  const [manageCarOpen, setManageCarOpen] = useState(false);
  const [manageCarDriver, setManageCarDriver] = useState(null);
  const [manageCarCar, setManageCarCar] = useState({});
  const [selectedCarId, setSelectedCarId] = useState("");
  const [removeCarDialogue, setRemoveCarDialogue] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailDriver, setDetailDriver] = useState(null);

  const driversList = useSelector((state) => state.driversList);
  const { loading, error, drivers, totalCount } = driversList;
  const carList = useSelector((state) => state.carList);
  const { loading: carListLoading, error: carListError, cars } = carList;

  const dischargeDriver = (driver, car) => {
    dispatch(
      updateDriver({
        _id: driver._id,
        firstName: driver.firstName,
        lastName: driver.lastName,
        mobileNumber: driver.mobileNumber,
        password: driver.password,
        gender: driver.gender,
        licence: driver.licence,
        image: driver.photo,
        licenceImage: driver.licenceImage,
        carAssignedDate: driver.carAssignedDate,
        designation: driver.designation,
        birthDate: driver.birthDate,
        carId: null,
        status: "inactive",
      }),
      dispatch(
        updateCar({
          _id: car._id,
          carName: car.carName,
          RCNumber: car.RCNumber,
          PUCNumber: car.PUCNumber,
          carNumber: car.carNumber,
          insuranceNumber: car.insuranceNumber,

          carImage: car.carImage,
          carRCTCNo: car.carRCTCNo,
          carRCTCImage: car.carRCTCImage,
          RCBookImage: car.RCBookImage,
          PUCImage: car.PUCImage,
          PUCStartDate: car.PUCStartDate,
          PUCEndDate: car.PUCEndDate,
          insuranceImage: car.insuranceImage,
          insuranceStartDate: car.insuranceStartDate,
          insuranceEndDate: car.insuranceEndDate,
          carFitnessImage: car.carFitnessImage,
          carFitnessStartDate: car.carFitnessStartDate,
          carFitnessEndDate: car.carFitnessEndDate,
          carPurchaseInvoice: car.carPurchaseInvoice,
          carPurchaseInvoiceDate: car.carPurchaseInvoiceDate,

          carStatus: false,
        }),
      ),
    );
    window.location.reload();
  };

  return (
    <>
      {loading || carListLoading ? (
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Car</TableCell>
                  <TableCell>Joining Date</TableCell>
                  <TableCell>Monthly Reading</TableCell>
                  {/* <TableCell>Status</TableCell> */}
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[...Array(10)].map((_, i) => {
                  return (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton variant="text" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      ) : (
        <>
          <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
            <TableContainer>
              <Table stickyHeader className="mb-0">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Contact</TableCell>
                    <TableCell>Car</TableCell>
                    <TableCell>Joining Date</TableCell>
                    <TableCell>Monthly Reading</TableCell>
                    {/* <TableCell>Status</TableCell> */}
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {drivers?.map((d) => (
                    <TableRow key={d._id}>
                      <TableCell>
                        <MuiLink
                          component="button"
                          variant="body2"
                          style={{
                            cursor: "pointer",
                            textDecoration: "none",
                            fontWeight: 500,
                          }}
                          onClick={() => {
                            setDetailDriver(d);
                            setDetailOpen(true);
                          }}
                        >
                          {d.firstName}&nbsp;{d.lastName}
                        </MuiLink>
                      </TableCell>
                      <TableCell>{displayValue(d.mobileNumber)}</TableCell>
                      {d.carId ? (
                        cars?.map((car) => {
                          if (d.carId === car._id) {
                            return (
                              <TableCell key={car._id}>
                                {displayValue(car.carNumber)}
                              </TableCell>
                            );
                          }
                          return null;
                        })
                      ) : (
                        <TableCell>
                          <HorizontalRuleIcon
                            style={{ color: "#bdbdbd", fontSize: 18 }}
                          />
                        </TableCell>
                      )}
                      <TableCell>
                        {displayValue(displayDateFormate(d.carAssignedDate))}
                      </TableCell>
                      <TableCell>
                        {displayValue(d.monthlyTripReading)}
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={(e) => {
                            setAnchorEl(e.currentTarget);
                            setMenuDriver(d);
                          }}
                          style={{ padding: 6 }}
                          size="small"
                        >
                          <MoreHorizIcon style={{ color: "#555" }} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={totalCount || 0}
              page={(page || 1) - 1}
              onPageChange={(_, newPage) => onPageChange(newPage + 1)}
              rowsPerPage={10}
              rowsPerPageOptions={[10]}
              style={{
                position: "sticky",
                bottom: 0,
                backgroundColor: "#fff",
                borderTop: "1px solid #e0e0e0",
              }}
            />
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => {
                setAnchorEl(null);
                setMenuDriver(null);
              }}
              getContentAnchorEl={null}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
              transformOrigin={{ vertical: "top", horizontal: "center" }}
              variant="menu"
              autoFocus={false}
              disableAutoFocusItem
              MenuListProps={{ style: { paddingTop: 0, paddingBottom: 0 } }}
            >
              <MenuItem
                onClick={() => {
                  const id = menuDriver?._id;
                  setAnchorEl(null);
                  setMenuDriver(null);
                  setEditDriverId(id);
                  setEditOpen(true);
                }}
                style={{ padding: "10px 20px" }}
              >
                <EditIcon
                  style={{ marginRight: 8, color: "#555" }}
                  fontSize="small"
                />
                Edit Driver
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => {
                  const d = menuDriver;
                  setAnchorEl(null);
                  setMenuDriver(null);
                  setManageCarDriver(d);
                  const driverCar = d.carId
                    ? cars?.find((c) => c._id === d.carId) || {}
                    : {};
                  setManageCarCar(driverCar);
                  setManageCarOpen(true);
                }}
                style={{ padding: "10px 20px" }}
              >
                <CarIcon
                  style={{ marginRight: 8, color: "#555" }}
                  fontSize="small"
                />
                Manage Car
              </MenuItem>
              {status === "active" && <Divider />}
              {status === "active" && (
                <MenuItem
                  onClick={() => {
                    const d = menuDriver;
                    setAnchorEl(null);
                    setMenuDriver(null);
                    setDialogue(true);
                    setDriver(d);
                    d.carId &&
                      cars.map((car) => d.carId === car._id && setCar(car));
                  }}
                  style={{ padding: "10px 20px" }}
                >
                  <InactiveIcon
                    style={{ marginRight: 8, color: "#555" }}
                    fontSize="small"
                  />
                  Deactivate
                </MenuItem>
              )}
              <Divider />
              <MenuItem
                onClick={() => {
                  const id = menuDriver?._id;
                  setAnchorEl(null);
                  setMenuDriver(null);
                  window.location.href = `#/app/drivers/history/${id}`;
                }}
                style={{ padding: "10px 20px" }}
              >
                <HistoryIcon
                  style={{ marginRight: 8, color: "#555" }}
                  fontSize="small"
                />
                View History
              </MenuItem>
            </Menu>
            <Dialog
              onClose={() => setDialogue(false)}
              open={dialogue}
              TransitionComponent={Transition}
            >
              <DialogTitle>{`Car will be removed for the Driver..!!`}</DialogTitle>

              <DialogActions>
                <Button onClick={() => dischargeDriver(driver, car)}>OK</Button>
                <Button autoFocus onClick={() => setDialogue(false)}>
                  Cancel
                </Button>
              </DialogActions>
            </Dialog>
          </Paper>
        </>
      )}
      {editOpen && (
        <EditDriverForm
          open={editOpen}
          onClose={() => {
            setEditOpen(false);
            setEditDriverId(null);
            dispatch(getDriversList("", 1, 1000, ""));
          }}
          driverId={editDriverId}
        />
      )}
      {manageCarOpen && manageCarDriver && (
        <Dialog
          open={manageCarOpen}
          onClose={() => {
            setManageCarOpen(false);
            setManageCarDriver(null);
            setManageCarCar({});
            setSelectedCarId("");
          }}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle style={{ paddingBottom: 0 }} disableTypography>
            <Typography variant="h6" style={{ fontWeight: 700 }}>
              Manage Car — {manageCarDriver.firstName}{" "}
              {manageCarDriver.lastName}
            </Typography>
          </DialogTitle>
          <DialogContent style={{ paddingTop: 16 }}>
            {manageCarCar._id && (
              <Typography
                variant="subtitle2"
                style={{ color: "#888", marginBottom: 4 }}
              >
                Current Car
              </Typography>
            )}
            {manageCarCar._id && (
              <Grid
                container
                alignItems="center"
                justifyContent="space-between"
                style={{ marginBottom: 16 }}
              >
                <Typography variant="body1">
                  {manageCarCar.carName} — {manageCarCar.carNumber}
                </Typography>
                <Button
                  startIcon={<DeleteIcon />}
                  onClick={() => setRemoveCarDialogue(true)}
                  style={{
                    textTransform: "none",
                    color: "#f44336",
                  }}
                  size="small"
                >
                  Remove Car
                </Button>
              </Grid>
            )}
            <Divider style={{ marginBottom: 16 }} />
            <Typography
              variant="subtitle2"
              style={{ color: "#888", marginBottom: 8 }}
            >
              Update Car
            </Typography>
            <FormControl variant="outlined" fullWidth>
              <InputLabel id="manage-car-label">Choose Car</InputLabel>
              <Select
                labelId="manage-car-label"
                label="Choose Car"
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                MenuProps={{
                  getContentAnchorEl: null,
                  anchorOrigin: { vertical: "bottom", horizontal: "left" },
                  transformOrigin: { vertical: "top", horizontal: "left" },
                }}
              >
                <MenuItem value="">
                  <em>Choose Car</em>
                </MenuItem>
                {cars?.map((c) =>
                  !c.carStatus ? (
                    <MenuItem value={c} key={c._id}>
                      {c.carName} — {c.carNumber}
                    </MenuItem>
                  ) : null,
                )}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions
            style={{ padding: "12px 24px", justifyContent: "flex-end" }}
          >
            <Button
              onClick={() => {
                setManageCarOpen(false);
                setManageCarDriver(null);
                setManageCarCar({});
                setSelectedCarId("");
                dispatch(getDriversList("", 1, 1000, ""));
                dispatch(getCarList("", 1, 1000, ""));
              }}
              style={{
                textTransform: "none",
                color: "#555",
                fontWeight: 700,
                marginRight: 8,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="outlined"
              color="primary"
              style={{ textTransform: "none" }}
              disabled={!selectedCarId}
              onClick={() => {
                const d = manageCarDriver;
                if (d.carId) {
                  dispatch(getCarDetails(d.carId));
                }
                dispatch(
                  updateCar({
                    ...selectedCarId,
                    carStatus: true,
                  }),
                );
                dispatch(
                  updateDriver({
                    _id: d._id,
                    firstName: d.firstName,
                    lastName: d.lastName,
                    mobileNumber: d.mobileNumber,
                    password: d.password,
                    gender: d.gender,
                    licence: d.licence,
                    image: d.photo,
                    licenceImage: d.licenceImage,
                    carAssignedDate: d.carAssignedDate,
                    designation: d.designation,
                    birthDate: d.birthDate,
                    carId: selectedCarId._id,
                    status: d.status,
                  }),
                );
                setManageCarOpen(false);
                setManageCarDriver(null);
                setManageCarCar({});
                setSelectedCarId("");
                setTimeout(() => {
                  dispatch(getDriversList("", 1, 1000, ""));
                  dispatch(getCarList("", 1, 1000, ""));
                }, 500);
              }}
            >
              Update Car
            </Button>
          </DialogActions>

          {/* Remove Car Confirmation */}
          <Dialog
            open={removeCarDialogue}
            onClose={() => setRemoveCarDialogue(false)}
            TransitionComponent={Transition}
          >
            <DialogTitle>Car will be removed for the Driver</DialogTitle>
            <DialogActions>
              <Button
                onClick={() => {
                  const d = manageCarDriver;
                  const c = manageCarCar;
                  dispatch(
                    updateDriver({
                      _id: d._id,
                      firstName: d.firstName,
                      lastName: d.lastName,
                      mobileNumber: d.mobileNumber,
                      password: d.password,
                      gender: d.gender,
                      licence: d.licence,
                      image: d.photo,
                      licenceImage: d.licenceImage,
                      carAssignedDate: d.carAssignedDate,
                      designation: d.designation,
                      birthDate: d.birthDate,
                      carId: null,
                      status: d.status,
                    }),
                  );
                  dispatch(
                    updateCar({
                      _id: c._id,
                      carName: c.carName,
                      carNumber: c.carNumber,
                      carImage: c.carImage,
                      RCNumber: c.RCNumber,
                      RCBookImage: c.RCBookImage,
                      PUCNumber: c.PUCNumber,
                      PUCImage: c.PUCImage,
                      PUCStartDate: c.PUCStartDate,
                      PUCEndDate: c.PUCEndDate,
                      insuranceNumber: c.insuranceNumber,
                      insuranceImage: c.insuranceImage,
                      insuranceStartDate: c.insuranceStartDate,
                      insuranceEndDate: c.insuranceEndDate,
                      carFitnessImage: c.carFitnessImage,
                      carFitnessStartDate: c.carFitnessStartDate,
                      carFitnessEndDate: c.carFitnessEndDate,
                      carRCTCNo: c.carRCTCNo,
                      carRCTCImage: c.carRCTCImage,
                      carPurchaseInvoice: c.carPurchaseInvoice,
                      carPurchaseInvoiceDate: c.carPurchaseInvoiceDate,
                      carStatus: false,
                    }),
                  );
                  setRemoveCarDialogue(false);
                  setManageCarOpen(false);
                  setManageCarDriver(null);
                  setManageCarCar({});
                  setTimeout(() => {
                    dispatch(getDriversList("", 1, 1000, ""));
                    dispatch(getCarList("", 1, 1000, ""));
                  }, 500);
                }}
              >
                OK
              </Button>
              <Button autoFocus onClick={() => setRemoveCarDialogue(false)}>
                Cancel
              </Button>
            </DialogActions>
          </Dialog>
        </Dialog>
      )}

      {/* Driver Detail Modal */}
      <Dialog
        open={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setDetailDriver(null);
        }}
        maxWidth="sm"
        fullWidth
      >
        {detailDriver && (
          <>
            <DialogTitle style={{ paddingBottom: 0 }} disableTypography>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Typography variant="h6" style={{ fontWeight: 700 }}>
                  Driver Details
                </Typography>
                <Chip
                  label={
                    detailDriver.status === "active" ? "Active" : "Inactive"
                  }
                  style={{
                    backgroundColor:
                      detailDriver.status === "active" ? "#e8f5e9" : "#ffebee",
                    color:
                      detailDriver.status === "active" ? "#2e7d32" : "#c62828",
                    fontWeight: 500,
                  }}
                  size="small"
                />
              </div>
            </DialogTitle>
            <DialogContent>
              <Divider style={{ margin: "16px 0" }} />
              <Typography
                variant="subtitle1"
                style={{
                  fontWeight: 700,
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <PersonIcon
                  style={{ marginRight: 6, color: "#555" }}
                  fontSize="small"
                />
                Personal Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Name
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.firstName} {detailDriver.lastName}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Mobile
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.mobileNumber || "N/A"}
                  </Typography>
                </Grid>
              </Grid>

              <Grid container spacing={2} style={{ marginTop: 8 }}>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Designation
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.designation || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Birth Date
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.birthDate
                      ? displayDateFormate(detailDriver.birthDate)
                      : "N/A"}
                  </Typography>
                </Grid>
              </Grid>

              <Divider style={{ margin: "16px 0" }} />
              <Typography
                variant="subtitle1"
                style={{
                  fontWeight: 700,
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <CarIcon
                  style={{ marginRight: 6, color: "#555" }}
                  fontSize="small"
                />
                License & Car Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    License Number
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.licence || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Car
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.carId
                      ? cars?.find((c) => c._id === detailDriver.carId)
                          ?.carNumber || "N/A"
                      : "N/A"}
                  </Typography>
                </Grid>
              </Grid>

              <Grid container spacing={2} style={{ marginTop: 8 }}>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Joining Date
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.carAssignedDate
                      ? displayDateFormate(detailDriver.carAssignedDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Monthly Reading
                  </Typography>
                  <Typography variant="body1">
                    {detailDriver.monthlyTripReading || "N/A"}
                  </Typography>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions
              style={{
                padding: "12px 24px",
                justifyContent: "flex-end",
              }}
            >
              <Button
                onClick={() => {
                  setDetailOpen(false);
                  setDetailDriver(null);
                }}
                style={{
                  textTransform: "none",
                  color: "#555",
                  fontWeight: 700,
                }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

export default DriversTable;
