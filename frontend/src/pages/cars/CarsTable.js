import {
  Grid,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  Link as MuiLink,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button as MuiButton,
} from "@material-ui/core";

import Skeleton from "@mui/material/Skeleton";
import moment from "moment";
import { TbEditCircle } from "react-icons/tb";
import {
  RemoveRedEyeRounded as ViewIcon,
  HistoryRounded as HistoryIcon,
  Cancel as CloseIcon,
  MoreHoriz as MoreHorizIcon,
  Edit as EditIcon,
  DirectionsCar as CarIcon,
  Assignment as DocIcon,
} from "@material-ui/icons";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { Divider } from "@material-ui/core";
import useStyles from "../dashboard/styles";
import { Notifications as AlertIcon } from "@material-ui/icons";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCarList } from "../../Actions/carActions";
import { Link } from "react-router-dom";
import { Avatar, Box, Modal } from "@mui/material";
import EditCarForm from "./Edit/EditCarForm1";
import { displayDateFormate } from "../../Services/DateFormate";
import { Remove as HorizontalRuleIcon } from "@material-ui/icons";

const displayValue = (value) =>
  value !== undefined && value !== null && value !== "" ? (
    value
  ) : (
    <HorizontalRuleIcon style={{ color: "#bdbdbd", fontSize: 18 }} />
  );

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  height: 500,
  overflow: "scroll",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
};

const CarsTable = ({ page, onPageChange }) => {
  const dispatch = useDispatch();

  const classes = useStyles();
  const [modalCar, setModalCar] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showPopover, setShowPopover] = useState(false);
  const [carPopover, setCarPopover] = useState();
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuCar, setMenuCar] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editCarId, setEditCarId] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailCar, setDetailCar] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const carList = useSelector((state) => state.carList);
  const { loading: carListLoading, cars, totalCount } = carList;

  return (
    <>
      {carListLoading ? (
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Car</TableCell>
                  <TableCell>Insurance No.</TableCell>
                  <TableCell>RC-TC No.</TableCell>
                  <TableCell>PUC No</TableCell>
                  <TableCell>Remark</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[...Array(10)].map((_) => {
                  return (
                    <TableRow>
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
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Car</TableCell>
                  <TableCell>Insurance No.</TableCell>
                  <TableCell>RC-TC No.</TableCell>
                  <TableCell>PUC No</TableCell>
                  <TableCell>Remark</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {cars?.map((car, i) => {
                  return (
                    <TableRow key={car._id}>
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
                            setDetailCar(car);
                            setDetailOpen(true);
                          }}
                        >
                          {car.carNumber}
                        </MuiLink>
                      </TableCell>
                      <TableCell>
                        {displayValue(car?.insuranceNumber)}
                      </TableCell>
                      {car.carRCTCNo?.length > 20 ? (
                        <TableCell>{car.carRCTCNo?.slice(0, 20)}...</TableCell>
                      ) : (
                        <TableCell>{displayValue(car.carRCTCNo)}</TableCell>
                      )}
                      <TableCell>{displayValue(car?.PUCNumber)}</TableCell>
                      <TableCell>
                        {(moment(car?.PUCEndDate).diff(Date.now(), "days") <
                          5 &&
                          moment(car?.PUCEndDate).diff(Date.now(), "days") >
                            0) ||
                        (moment(car?.insuranceEndDate).diff(
                          Date.now(),
                          "days",
                        ) < 5 &&
                          moment(car?.insuranceEndDate).diff(
                            Date.now(),
                            "days",
                          ) > 0) ||
                        (moment(car?.carFitnessEndDate).diff(
                          Date.now(),
                          "days",
                        ) < 5 &&
                          moment(car?.carFitnessEndDate).diff(
                            Date.now(),
                            "days",
                          ) > 0) ? (
                          <IconButton color="secondary">
                            <AlertIcon
                              onClick={() => {
                                setShowPopover(true);
                                setCarPopover(car);
                              }}
                            ></AlertIcon>
                          </IconButton>
                        ) : moment(car?.PUCEndDate).diff(Date.now(), "days") <
                            0 ||
                          moment(car?.insuranceEndDate).diff(
                            Date.now(),
                            "days",
                          ) < 0 ||
                          moment(carPopover?.carFitnessEndDate).diff(
                            Date.now(),
                            "days",
                          ) < 0 ? (
                          <IconButton color="secondary">
                            <AlertIcon
                              onClick={() => {
                                setShowPopover(true);
                                setCarPopover(car);
                              }}
                            ></AlertIcon>
                          </IconButton>
                        ) : (
                          <></>
                        )}
                      </TableCell>
                      {car.carStatus === true ? (
                        <TableCell style={{ color: "green" }}>
                          {" "}
                          Assigned{" "}
                        </TableCell>
                      ) : (
                        <TableCell style={{ color: "red" }}>
                          Unassigned
                        </TableCell>
                      )}

                      <TableCell>
                        <IconButton
                          onClick={(e) => {
                            setAnchorEl(e.currentTarget);
                            setMenuCar(car);
                          }}
                          style={{ padding: 6 }}
                          size="small"
                        >
                          <MoreHorizIcon style={{ color: "#555" }} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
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
              setMenuCar(null);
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
                const id = menuCar?._id;
                setAnchorEl(null);
                setMenuCar(null);
                setEditCarId(id);
                setEditOpen(true);
              }}
              style={{ padding: "10px 20px" }}
            >
              <EditIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Edit Car
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                setShowModal(true);
                setModalCar(menuCar);
                setMenuCar(null);
              }}
              style={{ padding: "10px 20px" }}
            >
              <ViewIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              View Details
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                const id = menuCar?._id;
                setAnchorEl(null);
                setMenuCar(null);
                window.location.href = `#/app/cars/history/${id}`;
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
          <Modal
            open={showModal}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              {/* <img
                alt=""
                style={{ height: "100%", width: "100%" }}
                src={`${modalCar.carImage}`}
              /> */}{" "}
              <Grid
                container
                direction="row"
                justify="space-between"
                alignItems="center"
                // style={{
                //   position: "f",
                // }}
              >
                <Grid item xs={11}></Grid>
                <Grid item xs={1}>
                  <Typography
                    style={{
                      margin: "6px",
                      fontWidth: "bold",
                      position: "sticky",
                    }}
                  >
                    <CloseIcon
                      style={{
                        cursor: "pointer",
                      }}
                      onClick={() => setShowModal(false)}
                    />
                  </Typography>
                </Grid>
              </Grid>
              <Grid container spacing={2}>
                <Grid
                  container
                  direction="row"
                  justify="space-between"
                  alignItems="center"
                >
                  <Grid>
                    <Typography>Car Image</Typography>
                    <img
                      alt=""
                      style={{ height: "200px", width: "200px" }}
                      src={`${modalCar.carImage}`}
                    />
                  </Grid>
                  <Grid>
                    <Typography>RCTC Image</Typography>
                    <img
                      alt=""
                      style={{ height: "200px", width: "200px" }}
                      src={`${modalCar.carRCTCImage}`}
                    />
                  </Grid>
                </Grid>
                <Grid
                  container
                  direction="row"
                  justify="space-between"
                  alignItems="center"
                >
                  <Grid>
                    <Typography>RC Book</Typography>
                    <img
                      alt=""
                      style={{ height: "200px", width: "200px" }}
                      src={`${modalCar.RCBookImage}`}
                    />
                  </Grid>
                  <Grid>
                    <Typography>PUC Image</Typography>
                    <img
                      alt=""
                      style={{ height: "200px", width: "200px" }}
                      src={`${modalCar.PUCImage}`}
                    />
                  </Grid>
                </Grid>
                <Grid
                  container
                  direction="row"
                  justify="space-between"
                  alignItems="center"
                >
                  <Grid>
                    <Typography>Insurance Image</Typography>
                    <img
                      alt=""
                      style={{ height: "200px", width: "200px" }}
                      src={`${modalCar.insuranceImage}`}
                    />
                  </Grid>
                  <Grid>
                    <Typography>Fitness Crt</Typography>
                    <img
                      alt=""
                      style={{ height: "200px", width: "200px" }}
                      src={`${modalCar.carFitnessImage}`}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          </Modal>
        </Paper>
      )}
      {/* Car Detail Modal */}
      <Dialog
        open={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setDetailCar(null);
        }}
        maxWidth="sm"
        fullWidth
      >
        {detailCar && (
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
                  {detailCar.carName} - {detailCar.carNumber}
                </Typography>
                <Chip
                  label={detailCar.carStatus ? "Assigned" : "Unassigned"}
                  style={{
                    backgroundColor: detailCar.carStatus
                      ? "#e8f5e9"
                      : "#ffebee",
                    color: detailCar.carStatus ? "#2e7d32" : "#c62828",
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
                  gap: 6,
                }}
              >
                <CarIcon fontSize="small" />
                Basic Info
              </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={4}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Car Name
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.carName || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Car Number
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.carNumber || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Car Image
                  </Typography>
                  {detailCar.carImage ? (
                    <Avatar
                      alt="Car"
                      src={detailCar.carImage}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() => setPreviewImage(detailCar.carImage)}
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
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
                  gap: 6,
                }}
              >
                <DocIcon fontSize="small" />
                Fitness Details
              </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Fitness Start Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.carFitnessStartDate
                      ? displayDateFormate(detailCar.carFitnessStartDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Fitness End Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.carFitnessEndDate
                      ? displayDateFormate(detailCar.carFitnessEndDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Fitness Image
                  </Typography>
                  {detailCar.carFitnessImage ? (
                    <Avatar
                      alt="Fitness"
                      src={detailCar.carFitnessImage}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() => setPreviewImage(detailCar.carFitnessImage)}
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
                </Grid>
              </Grid>
              <Grid
                container
                spacing={2}
                style={{ marginTop: 8 }}
                alignItems="center"
              >
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Purchase Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.carPurchaseInvoiceDate
                      ? displayDateFormate(detailCar.carPurchaseInvoiceDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Purchase Invoice
                  </Typography>
                  {detailCar.carPurchaseInvoice ? (
                    <Avatar
                      alt="Purchase"
                      src={detailCar.carPurchaseInvoice}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() =>
                        setPreviewImage(detailCar.carPurchaseInvoice)
                      }
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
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
                  gap: 6,
                }}
              >
                <DocIcon fontSize="small" />
                PUC Details
              </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    PUC Number
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.PUCNumber || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    PUC Start Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.PUCStartDate
                      ? displayDateFormate(detailCar.PUCStartDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    PUC End Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.PUCEndDate
                      ? displayDateFormate(detailCar.PUCEndDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    PUC Image
                  </Typography>
                  {detailCar.PUCImage ? (
                    <Avatar
                      alt="PUC"
                      src={detailCar.PUCImage}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() => setPreviewImage(detailCar.PUCImage)}
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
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
                  gap: 6,
                }}
              >
                <DocIcon fontSize="small" />
                Insurance Details
              </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Insurance Number
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.insuranceNumber || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Insurance Start Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.insuranceStartDate
                      ? displayDateFormate(detailCar.insuranceStartDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Insurance End Date
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.insuranceEndDate
                      ? displayDateFormate(detailCar.insuranceEndDate)
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Insurance Image
                  </Typography>
                  {detailCar.insuranceImage ? (
                    <Avatar
                      alt="Insurance"
                      src={detailCar.insuranceImage}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() => setPreviewImage(detailCar.insuranceImage)}
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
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
                  gap: 6,
                }}
              >
                <DocIcon fontSize="small" />
                RC & RCTC Details
              </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    RCTC Number
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.carRCTCNo || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    RCTC Image
                  </Typography>
                  {detailCar.carRCTCImage ? (
                    <Avatar
                      alt="RCTC"
                      src={detailCar.carRCTCImage}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() => setPreviewImage(detailCar.carRCTCImage)}
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    RC Number
                  </Typography>
                  <Typography variant="body1">
                    {detailCar.RCNumber || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    RC Book Image
                  </Typography>
                  {detailCar.RCBookImage ? (
                    <Avatar
                      alt="RC Book"
                      src={detailCar.RCBookImage}
                      variant="rounded"
                      style={{ width: 56, height: 56, cursor: "pointer" }}
                      onClick={() => setPreviewImage(detailCar.RCBookImage)}
                    />
                  ) : (
                    <Typography variant="body2" style={{ color: "#bbb" }}>
                      N/A
                    </Typography>
                  )}
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions
              style={{
                padding: "12px 24px",
                justifyContent: "flex-end",
              }}
            >
              <MuiButton
                onClick={() => {
                  setDetailOpen(false);
                  setDetailCar(null);
                }}
                style={{
                  textTransform: "none",
                  color: "#555",
                  fontWeight: 700,
                }}
              >
                Close
              </MuiButton>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Single Image Preview Modal */}
      <Modal
        open={Boolean(previewImage)}
        onClose={() => setPreviewImage("")}
        aria-labelledby="image-preview"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            borderRadius: 2,
            p: 1,
            outline: "none",
            maxWidth: "90vw",
            maxHeight: "90vh",
          }}
        >
          <Grid
            container
            direction="row"
            justify="flex-end"
            alignItems="center"
          >
            <Grid item>
              <CloseIcon
                style={{ cursor: "pointer", fontSize: 22 }}
                onClick={() => setPreviewImage("")}
              />
            </Grid>
          </Grid>
          <img
            alt="Preview"
            style={{
              maxWidth: "80vw",
              maxHeight: "80vh",
              display: "block",
              margin: "0 auto",
              borderRadius: 4,
            }}
            src={previewImage}
          />
        </Box>
      </Modal>

      {editOpen && (
        <EditCarForm
          open={editOpen}
          onClose={() => {
            setEditOpen(false);
            setEditCarId(null);
            dispatch(getCarList("", 1, 1000, ""));
          }}
          carId={editCarId}
        />
      )}
    </>
  );
};

export default CarsTable;
