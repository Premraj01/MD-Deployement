import React, { useState, useEffect } from "react";
import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  Link,
  MenuItem,
  Grid,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Box,
} from "@material-ui/core";

import {
  CheckCircle as AcceptIcon,
  Cancel as CloseIcon,
  MoreHoriz as MoreHorizIcon,
  Check as CheckIcon,
  Clear as ClearIcon,
} from "@material-ui/icons";
import Menu from "@material-ui/core/Menu";
import { Divider } from "@material-ui/core";
import {
  getExpense,
  updateExpenseDepartment,
} from "../../Actions/expenseActions";
import { useDispatch, useSelector } from "react-redux";
import { displayDateFormate } from "../../Services/DateFormate";
import useStyles from "../dashboard/styles";
import { AppConst } from "../../constants/appConstants";
import { Slide } from "react-toastify";
import { Skeleton } from "@mui/material";
import { Remove as HorizontalRuleIcon } from "@material-ui/icons";

const displayValue = (value) =>
  value !== undefined && value !== null && value !== "" ? (
    value
  ) : (
    <HorizontalRuleIcon style={{ color: "#bdbdbd", fontSize: 18 }} />
  );

const states = {
  accepted: "success",
  pending: "warning",
  rejected: "secondary",
};

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ExpenseTable = ({
  expenses,
  loading,
  page,
  onPageChange,
  totalCount,
}) => {
  const dispatch = useDispatch();

  var classes = useStyles();

  const [department, setDepartment] = useState("Department");
  const [showModal, setShowModal] = useState(false);
  const [expenseImage, setExpenseImage] = useState("");
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState("Department");
  const [showAlert, setShowAlert] = useState(false);
  const [expense, setExpense] = useState("");
  const [statusId, setStatusId] = useState("");
  const [driver, setDriver] = useState("");
  const [loader, setLoader] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuExpense, setMenuExpense] = useState(null);
  const [detailExpense, setDetailExpense] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const updateStatus = () => {
    // dispatch(
    //   updateJourney(
    //     journey,
    //     status,
    //     statusId,
    //   ),
    // );
    setShowAlert(false);
  };

  const updateDepartmentHandler = (e, ex) => {
    // dispatch(updateExpenseDepartment(ex._id, e.target.value)).then(() => {
    //   dispatch(getExpense());
    // });
  };

  const exportToCsv = (e) => {
    let title = [`${" "},${" "},${"Driver Expenses"}`, `${" "}`];

    let headers = ["sr.No,Driver,Department,Date,Expense Type,Expense Amount"];
    let expenseTypes;
    // Convert users data to a csv
    let usersCsv = expenses.reduce((acc, ex, i) => {
      acc.push(
        [
          `${i + 1}`,
          `${ex.driver.firstName} ${ex.driver.lastName}`,
          `${ex.department === "" ? "-" : ex.department}`,
          `${displayDateFormate(ex.date)}`,
          `${ex.expenseType.toString().replace(",", " ")}`, // `${ex.expenseType}`,,
          `${ex.expenseAmount}`,
        ].join(","),
      );
      return acc;
    }, []);
    // downloadFile({
    //   data: [...title, ...headers, ...usersCsv].join("\n"),
    //   fileName: `expense_history.csv`,
    //   fileType: "text/csv",
    // });
    setShowDownloadModal(false);
  };

  return (
    <>
      {loading ? (
        <TableContainer style={{ maxHeight: "100%", overflow: "auto" }}>
          <Table stickyHeader className="mb-0">
            <TableHead>
              <TableRow>
                <TableCell>Driver</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Status</TableCell>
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
        <Paper sx={{ width: "100%", overflow: "hidden", flex: 1 }}>
          <TableContainer style={{ maxHeight: "100%", overflow: "auto" }}>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Driver</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {expenses.map((ex, i) => {
                  return (
                    <TableRow key={i}>
                      <TableCell>
                        {ex.driver?.firstName || ex.driver?.lastName ? (
                          <Link
                            component="button"
                            variant="body2"
                            onClick={() => {
                              setDetailExpense(ex);
                              setShowDetailModal(true);
                            }}
                            style={{
                              cursor: "pointer",
                              textDecoration: "none",
                              color: "#1976d2",
                              fontWeight: 500,
                            }}
                          >
                            {`${ex.driver?.firstName || ""} ${
                              ex.driver?.lastName || ""
                            }`.trim()}
                          </Link>
                        ) : (
                          <HorizontalRuleIcon
                            style={{ color: "#bdbdbd", fontSize: 18 }}
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        {displayValue(displayDateFormate(ex.date))}
                      </TableCell>

                      {ex.expenseType?.length > 20 ? (
                        <TableCell>{ex.expenseType.slice(0, 20)}...</TableCell>
                      ) : (
                        <TableCell>{displayValue(ex.expenseType)}</TableCell>
                      )}
                      <TableCell>{displayValue(ex.expenseAmount)}</TableCell>
                      {ex?.department ? (
                        <TableCell>{ex?.department}</TableCell>
                      ) : (
                        <TableCell>
                          <FormControl
                            style={{
                              width: "200px",
                            }}
                            variant="outlined"
                          >
                            <InputLabel id="select-label">
                              <em>Choose Department</em>
                            </InputLabel>
                            <Select
                              labelId="select-label"
                              id={`${ex._id}`}
                              label="Choose Department"
                              onChange={(e) => setDepartment(e.target.value)}
                              autoWidth
                            >
                              {AppConst.DEPARTMENT_LIST.map((d, i) => {
                                return (
                                  <MenuItem value={d} key={i}>
                                    {d}
                                  </MenuItem>
                                );
                              })}
                            </Select>
                          </FormControl>
                        </TableCell>
                      )}

                      <TableCell>
                        <Chip
                          label={
                            ex.status === "accepted"
                              ? "Approved"
                              : ex.status === "rejected"
                              ? "Rejected"
                              : "Submitted"
                          }
                          style={{
                            backgroundColor:
                              ex.status === "accepted"
                                ? "#e8f5e9"
                                : ex.status === "rejected"
                                ? "#ffebee"
                                : "#fff3e0",
                            color:
                              ex.status === "accepted"
                                ? "#2e7d32"
                                : ex.status === "rejected"
                                ? "#c62828"
                                : "#e65100",
                            fontWeight: 500,
                          }}
                          size="small"
                        />
                      </TableCell>

                      <TableCell>
                        {ex.status === "pending" ||
                        ex.status === "submitted" ? (
                          <IconButton
                            onClick={(e) => {
                              setAnchorEl(e.currentTarget);
                              setMenuExpense(ex);
                            }}
                            style={{ padding: 6 }}
                            size="small"
                          >
                            <MoreHorizIcon style={{ color: "#555" }} />
                          </IconButton>
                        ) : (
                          <HorizontalRuleIcon
                            style={{ color: "#bdbdbd", fontSize: 18 }}
                          />
                        )}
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
              setMenuExpense(null);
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
                setAnchorEl(null);
                setShowAlert(true);
                setStatus("accepted");
                setStatusId(menuExpense?._id);
                setMenuExpense(null);
              }}
              style={{ padding: "10px 20px" }}
            >
              <CheckIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Approve
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                setShowAlert(true);
                setStatus("rejected");
                setStatusId(menuExpense?._id);
                setMenuExpense(null);
              }}
              style={{ padding: "10px 20px" }}
            >
              <ClearIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Reject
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
        </Paper>
      )}

      {/* Expense Details Modal */}
      <Dialog
        open={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setDetailExpense(null);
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
            <Typography variant="h6">Expense Details</Typography>
            <IconButton
              size="small"
              onClick={() => {
                setShowDetailModal(false);
                setDetailExpense(null);
              }}
            >
              <ClearIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {detailExpense && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Driver Name
                </Typography>
                <Typography variant="body1">
                  {`${detailExpense.driver?.firstName || ""} ${
                    detailExpense.driver?.lastName || ""
                  }`.trim() || "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Date
                </Typography>
                <Typography variant="body1">
                  {displayDateFormate(detailExpense.date) || "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Expense Type
                </Typography>
                <Typography variant="body1">
                  {detailExpense.expenseType || "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Amount
                </Typography>
                <Typography variant="body1">
                  {detailExpense.expenseAmount != null
                    ? `₹${detailExpense.expenseAmount}`
                    : "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Department
                </Typography>
                <Typography variant="body1">
                  {detailExpense.department || "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">
                  Status
                </Typography>
                <Typography variant="body1">
                  <Chip
                    label={
                      detailExpense.status === "accepted"
                        ? "Approved"
                        : detailExpense.status === "rejected"
                        ? "Rejected"
                        : "Submitted"
                    }
                    style={{
                      backgroundColor:
                        detailExpense.status === "accepted"
                          ? "#e8f5e9"
                          : detailExpense.status === "rejected"
                          ? "#ffebee"
                          : "#fff3e0",
                      color:
                        detailExpense.status === "accepted"
                          ? "#2e7d32"
                          : detailExpense.status === "rejected"
                          ? "#c62828"
                          : "#e65100",
                      fontWeight: 500,
                    }}
                    size="small"
                  />
                </Typography>
              </Grid>
              {detailExpense.expenseRemark && (
                <Grid item xs={12}>
                  <Typography variant="caption" color="textSecondary">
                    Remark
                  </Typography>
                  <Typography variant="body1">
                    {detailExpense.expenseRemark}
                  </Typography>
                </Grid>
              )}
              {detailExpense.expenseReceiptImage && (
                <Grid item xs={12}>
                  <Typography
                    variant="caption"
                    color="textSecondary"
                    style={{ marginBottom: 8, display: "block" }}
                  >
                    Receipt
                  </Typography>
                  <img
                    src={detailExpense.expenseReceiptImage}
                    alt="Expense Receipt"
                    style={{
                      maxWidth: "100%",
                      maxHeight: 300,
                      borderRadius: 8,
                      border: "1px solid #e0e0e0",
                    }}
                  />
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ExpenseTable;
