import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getJourneyList,
  updateJourney,
} from "../../../../Actions/journeyActions";
import Skeleton from "@mui/material/Skeleton";
import {
  Table,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Grid,
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
  Button,
  Slide,
  TableContainer,
  TablePagination,
  Paper,
  Snackbar,
  IconButton,
  Typography,
  Chip,
  Link as MuiLink,
} from "@material-ui/core";
import {
  MoreHoriz as MoreHorizIcon,
  Check as CheckIcon,
  Clear as ClearIcon,
  DirectionsCar as CarIcon,
  Person as PersonIcon,
} from "@material-ui/icons";
import { Remove as HorizontalRuleIcon } from "@material-ui/icons";
import { Divider } from "@material-ui/core";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import useStyles from "../../styles";
import { displayDateFormate } from "../../../../Services/DateFormate";
import Notification from "../../../../components/Notification/Notification";

const displayValue = (value) =>
  value !== undefined && value !== null && value !== "" ? (
    value
  ) : (
    <HorizontalRuleIcon style={{ color: "#bdbdbd", fontSize: 18 }} />
  );

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const JourneyTable = ({ page, onPageChange }) => {
  const dispatch = useDispatch();

  const position = { vertical: "top", horizontal: "right" };
  const { vertical, horizontal } = position;
  const [showAlert, setShowAlert] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [statusId, setStatusId] = useState("");
  const [journey, setJourney] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuJourney, setMenuJourney] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailJourney, setDetailJourney] = useState(null);
  const [statusAnchorEl, setStatusAnchorEl] = useState(null);

  const journeyList = useSelector((state) => state.journeyList);
  const { loading, journeys, totalCount } = journeyList;

  const classes = useStyles();

  const updateStatus = () => {
    dispatch(updateJourney(journey, status, statusId)).then(() =>
      dispatch(getJourneyList()),
    );
    setShowAlert(false);
  };

  const handleMenuOpen = (event, j) => {
    setAnchorEl(event.currentTarget);
    setMenuJourney(j);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuJourney(null);
  };

  const handleMenuAction = (actionStatus) => {
    setStatus(actionStatus);
    setJourney(menuJourney);
    setStatusId(menuJourney._id);
    setShowAlert(true);
    handleMenuClose();
  };

  return (
    <>
      {loading ? (
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Driver Name</TableCell>
                  <TableCell>Trip Description</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Start KM</TableCell>
                  <TableCell>End KM</TableCell>
                  <TableCell>Total Km</TableCell>
                  <TableCell>Actions</TableCell>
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
          <>
            <Snackbar
              open={success}
              autoHideDuration={1000}
              onClose={() => setSuccess(false)}
              anchorOrigin={{ vertical, horizontal }}
            >
              <Notification
                className={classes.notificationItem}
                shadowless
                type={status === "accepted" ? "info" : "delivered"}
                message={`Journey ${status.toUpperCase()}..!!`}
                variant="contained"
                color={status === "accepted" ? "success" : "secondary"}
              />
            </Snackbar>
          </>

          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Driver Name</TableCell>
                  <TableCell>Trip Description</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Start KM</TableCell>
                  <TableCell>End KM</TableCell>
                  <TableCell>Total Km</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {journeys?.map((j, i) => {
                  return (
                    <TableRow key={j._id}>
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
                            setDetailJourney(j);
                            setDetailOpen(true);
                          }}
                        >
                          {displayDateFormate(j.journey.journeyDate)}{" "}
                          {j.journey.journeyTime}
                        </MuiLink>
                      </TableCell>
                      <TableCell className="pl-3 fw-normal">
                        {j.driver.firstName} {j.driver.lastName}
                      </TableCell>

                      {j.journey.startDestination.length >= 25 ? (
                        <TableCell>
                          {j.journey.startDestination.slice(0, 25)}...
                        </TableCell>
                      ) : (
                        <TableCell>{j.journey.startDestination}</TableCell>
                      )}

                      <TableCell>
                        <Chip
                          label={
                            j.journey.status === "pending"
                              ? "Submitted"
                              : j.journey.status === "accepted"
                              ? "Approved"
                              : "Rejected"
                          }
                          style={{
                            backgroundColor:
                              j.journey.status === "accepted"
                                ? "#e8f5e9"
                                : j.journey.status === "rejected"
                                ? "#ffebee"
                                : "#fff3e0",
                            color:
                              j.journey.status === "accepted"
                                ? "#2e7d32"
                                : j.journey.status === "rejected"
                                ? "#c62828"
                                : "#e65100",
                            fontWeight: 500,
                          }}
                          size="small"
                        />
                      </TableCell>

                      <TableCell>
                        {displayValue(j.journey.startReading)}
                      </TableCell>
                      <TableCell>
                        {displayValue(j.journey.endReading)}
                      </TableCell>
                      <TableCell>
                        {j.journey.endReading && j.journey.startReading ? (
                          j.journey.endReading - j.journey.startReading
                        ) : (
                          <HorizontalRuleIcon
                            style={{ color: "#bdbdbd", fontSize: 18 }}
                          />
                        )}
                      </TableCell>

                      <TableCell>
                        <IconButton
                          onClick={(e) => handleMenuOpen(e, j)}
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
            onClose={handleMenuClose}
            getContentAnchorEl={null}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            transformOrigin={{ vertical: "top", horizontal: "center" }}
            variant="menu"
            autoFocus={false}
            disableAutoFocusItem
            MenuListProps={{ style: { paddingTop: 0, paddingBottom: 0 } }}
          >
            <MenuItem
              onClick={() => handleMenuAction("accepted")}
              style={{ padding: "10px 20px" }}
            >
              <CheckIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Approve Trip
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => handleMenuAction("rejected")}
              style={{ padding: "10px 20px" }}
            >
              <ClearIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Reject Trip
            </MenuItem>
          </Menu>

          <Dialog
            onClose={() => setShowAlert(false)}
            open={showAlert}
            TransitionComponent={Transition}
          >
            <DialogTitle>{`Status will be changed to ${status?.toUpperCase()}..!!`}</DialogTitle>
            <DialogActions>
              <Button onClick={updateStatus}>OK</Button>
              <Button autoFocus onClick={() => setShowAlert(false)}>
                Cancel
              </Button>
            </DialogActions>
          </Dialog>

          {/* Journey Detail Modal */}
          <Dialog
            open={detailOpen}
            onClose={() => {
              setDetailOpen(false);
              setDetailJourney(null);
            }}
            maxWidth="sm"
            fullWidth
          >
            {detailJourney && (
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
                      Journey Details
                    </Typography>
                    <Chip
                      label={
                        detailJourney.journey.status === "pending"
                          ? "Submitted"
                          : detailJourney.journey.status === "accepted"
                          ? "Approved"
                          : "Rejected"
                      }
                      style={{
                        backgroundColor:
                          detailJourney.journey.status === "accepted"
                            ? "#e8f5e9"
                            : detailJourney.journey.status === "rejected"
                            ? "#ffebee"
                            : "#fff3e0",
                        color:
                          detailJourney.journey.status === "accepted"
                            ? "#2e7d32"
                            : detailJourney.journey.status === "rejected"
                            ? "#c62828"
                            : "#e65100",
                        fontWeight: 500,
                      }}
                      size="small"
                    />
                  </div>
                </DialogTitle>
                <DialogContent>
                  <Typography
                    variant="subtitle2"
                    style={{ color: "#888", marginBottom: 4 }}
                  >
                    Date & Time
                  </Typography>
                  <Typography variant="body1" style={{ marginBottom: 16 }}>
                    {displayDateFormate(detailJourney.journey.journeyDate)}{" "}
                    {detailJourney.journey.journeyTime}
                  </Typography>

                  <Divider style={{ margin: "16px 0" }} />
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        Start Location
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.journey.startDestination}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        End Location
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.journey.endDestination}
                      </Typography>
                    </Grid>
                  </Grid>

                  <Divider style={{ margin: "16px 0" }} />
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        Start KM
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.journey.startReading}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        End KM
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.journey.endReading}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        Total KM
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.journey.endReading -
                          detailJourney.journey.startReading}
                      </Typography>
                    </Grid>
                  </Grid>

                  {detailJourney.journey.remark && (
                    <div>
                      <Divider style={{ margin: "16px 0" }} />
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        Remarks
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.journey.remark}
                      </Typography>
                    </div>
                  )}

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
                    Driver Details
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
                        {detailJourney.driver.firstName}{" "}
                        {detailJourney.driver.lastName}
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
                        {detailJourney.driver.mobileNumber || "N/A"}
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
                    Car Details
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        Car Name
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.car?.carName || "N/A"}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography
                        variant="subtitle2"
                        style={{ color: "#888", marginBottom: 4 }}
                      >
                        Car Number
                      </Typography>
                      <Typography variant="body1">
                        {detailJourney.car?.carNumber || "N/A"}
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
                      setDetailJourney(null);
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
                    onClick={(e) => setStatusAnchorEl(e.currentTarget)}
                  >
                    Change Status
                  </Button>
                  <Menu
                    anchorEl={statusAnchorEl}
                    open={Boolean(statusAnchorEl)}
                    onClose={() => setStatusAnchorEl(null)}
                    getContentAnchorEl={null}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                    transformOrigin={{
                      vertical: "bottom",
                      horizontal: "center",
                    }}
                    variant="menu"
                    autoFocus={false}
                    disableAutoFocusItem
                    MenuListProps={{
                      style: { paddingTop: 0, paddingBottom: 0 },
                    }}
                  >
                    <MenuItem
                      onClick={() => {
                        setStatusAnchorEl(null);
                        setDetailOpen(false);
                        setStatus("accepted");
                        setJourney(detailJourney);
                        setStatusId(detailJourney._id);
                        setShowAlert(true);
                        setDetailJourney(null);
                      }}
                      style={{ padding: "10px 20px" }}
                    >
                      <CheckIcon
                        style={{ marginRight: 8, color: "#4caf50" }}
                        fontSize="small"
                      />
                      Approve
                    </MenuItem>
                    <Divider />
                    <MenuItem
                      onClick={() => {
                        setStatusAnchorEl(null);
                        setDetailOpen(false);
                        setStatus("rejected");
                        setJourney(detailJourney);
                        setStatusId(detailJourney._id);
                        setShowAlert(true);
                        setDetailJourney(null);
                      }}
                      style={{ padding: "10px 20px" }}
                    >
                      <ClearIcon
                        style={{ marginRight: 8, color: "#f44336" }}
                        fontSize="small"
                      />
                      Reject
                    </MenuItem>
                  </Menu>
                </DialogActions>
              </>
            )}
          </Dialog>
        </Paper>
      )}
    </>
  );
};

export default JourneyTable;
