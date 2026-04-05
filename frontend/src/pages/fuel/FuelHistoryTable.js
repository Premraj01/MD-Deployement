import React, { useState } from "react";
import {
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  IconButton,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Slide,
  Link,
  Box,
} from "@material-ui/core";
import {
  RemoveRedEyeRounded as ViewIcon,
  DeleteForever as DeleteIcon,
  Cancel as CloseIcon,
  Clear as ClearIcon,
  MoreHoriz as MoreHorizIcon,
} from "@material-ui/icons";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { Divider } from "@material-ui/core";
import useStyles from "../dashboard/styles";
import { displayDateFormate } from "../../Services/DateFormate";
import { Skeleton } from "@mui/material";
import { Typography } from "../../components/Wrappers/Wrappers";
import { deleteFuelWithId } from "../../Actions/carActions";
import { useDispatch } from "react-redux";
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

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const FuelHistoryTable = ({ carFuel, loading, car }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [fuelDeleteCarId, setFuelDeleteCarId] = useState("");
  const [page, setPage] = useState(0);

  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [fuelDeleteId, setFuelDeleteId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [fuelModal, setFuelModal] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuFuel, setMenuFuel] = useState(null);
  const [detailFuel, setDetailFuel] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const deleteFuelHandler = (fuelDeleteCarId, fuelDeleteId) => {
    dispatch(deleteFuelWithId(fuelDeleteCarId, fuelDeleteId));
    window.location.reload();
  };
  return (
    <>
      {loading ? (
        <TableContainer>
          <Table stickyHeader className="mb-0">
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Reading(in KM)</TableCell>
                <TableCell>Quantity(in Litre)</TableCell>
                <TableCell>Amount</TableCell>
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
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Reading(in KM)</TableCell>
                  <TableCell>Quantity(in Litre)</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {carFuel.slice(page * 10, page * 10 + 10).map((m, i) => {
                  return (
                    <TableRow key={i}>
                      <TableCell>
                        {displayDateFormate(m.date) ? (
                          <Link
                            component="button"
                            variant="body2"
                            onClick={() => {
                              setDetailFuel(m);
                              setShowDetailModal(true);
                            }}
                            style={{
                              cursor: "pointer",
                              textDecoration: "none",
                              color: "#1976d2",
                              fontWeight: 500,
                            }}
                          >
                            {displayDateFormate(m.date)}
                          </Link>
                        ) : (
                          <HorizontalRuleIcon
                            style={{ color: "#bdbdbd", fontSize: 18 }}
                          />
                        )}
                      </TableCell>
                      <TableCell>{displayValue(m.reading)}</TableCell>
                      <TableCell>{displayValue(m.quantity)}</TableCell>
                      <TableCell>{displayValue(m.amount)}</TableCell>

                      <TableCell>
                        <IconButton
                          onClick={(e) => {
                            setAnchorEl(e.currentTarget);
                            setMenuFuel(m);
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
            count={carFuel?.length || 0}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={10}
            rowsPerPageOptions={[10]}
            style={{
              position: "sticky",
              bottom: 0,
              backgroundColor: "#fff",
              borderTop: "1px solid #e0e0e0",
            }}
          />
        </Paper>
      )}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => {
          setAnchorEl(null);
          setMenuFuel(null);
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
            const m = menuFuel;
            setAnchorEl(null);
            setMenuFuel(null);
            setShowModal(true);
            setFuelModal(m);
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
            const m = menuFuel;
            setAnchorEl(null);
            setMenuFuel(null);
            setShowDeleteAlert(true);
            setFuelDeleteId(m._id);
            setFuelDeleteCarId(car._id);
          }}
          style={{ padding: "10px 20px" }}
        >
          <DeleteIcon
            style={{ marginRight: 8, color: "#555" }}
            fontSize="small"
          />
          Delete
        </MenuItem>
      </Menu>
      <Dialog
        onClose={() => setShowDeleteAlert(false)}
        open={showDeleteAlert}
        TransitionComponent={Transition}
      >
        <DialogTitle>{`Fuel history will be deleted..!!`}</DialogTitle>
        <DialogActions>
          <Button
            onClick={() => deleteFuelHandler(fuelDeleteCarId, fuelDeleteId)}
          >
            OK
          </Button>
          <Button autoFocus onClick={() => setShowDeleteAlert(false)}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* Fuel Details Modal */}
      <Dialog
        open={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setDetailFuel(null);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6">Fuel Details</Typography>
            <IconButton
              size="small"
              onClick={() => {
                setShowDetailModal(false);
                setDetailFuel(null);
              }}
            >
              <ClearIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {detailFuel && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Date
                </Typography>
                <Typography variant="body1">
                  {displayDateFormate(detailFuel.date) || "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Amount
                </Typography>
                <Typography variant="body1">
                  {detailFuel.amount != null ? `₹${detailFuel.amount}` : "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Reading (in KM)
                </Typography>
                <Typography variant="body1">
                  {detailFuel.reading != null ? detailFuel.reading : "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Quantity (in Litre)
                </Typography>
                <Typography variant="body1">
                  {detailFuel.quantity != null ? detailFuel.quantity : "—"}
                </Typography>
              </Grid>
              {detailFuel.time && (
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Time
                  </Typography>
                  <Typography variant="body1">{detailFuel.time}</Typography>
                </Grid>
              )}
              {(detailFuel.fuelReceiptImage ||
                detailFuel.fuelBillReceiptCopyImage ||
                detailFuel.odometerImage) && (
                <Grid item xs={12}>
                  <Box display="flex" flexWrap="wrap" style={{ gap: 16 }}>
                    {detailFuel.fuelReceiptImage && (
                      <Box>
                        <Typography
                          variant="caption"
                          color="textSecondary"
                          style={{ marginBottom: 8, display: "block" }}
                        >
                          Fuel Receipt
                        </Typography>
                        <img
                          alt="Fuel Receipt"
                          style={{
                            maxWidth: 180,
                            maxHeight: 200,
                            borderRadius: 8,
                            border: "1px solid #e0e0e0",
                          }}
                          src={detailFuel.fuelReceiptImage}
                        />
                      </Box>
                    )}
                    {detailFuel.fuelBillReceiptCopyImage && (
                      <Box>
                        <Typography
                          variant="caption"
                          color="textSecondary"
                          style={{ marginBottom: 8, display: "block" }}
                        >
                          Fuel Receipt Copy
                        </Typography>
                        <img
                          alt="Fuel Receipt Copy"
                          style={{
                            maxWidth: 180,
                            maxHeight: 200,
                            borderRadius: 8,
                            border: "1px solid #e0e0e0",
                          }}
                          src={detailFuel.fuelBillReceiptCopyImage}
                        />
                      </Box>
                    )}
                    {detailFuel.odometerImage && (
                      <Box>
                        <Typography
                          variant="caption"
                          color="textSecondary"
                          style={{ marginBottom: 8, display: "block" }}
                        >
                          Odometer Reading
                        </Typography>
                        <img
                          alt="Odometer Reading"
                          style={{
                            maxWidth: 180,
                            maxHeight: 200,
                            borderRadius: 8,
                            border: "1px solid #e0e0e0",
                          }}
                          src={detailFuel.odometerImage}
                        />
                      </Box>
                    )}
                  </Box>
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FuelHistoryTable;
