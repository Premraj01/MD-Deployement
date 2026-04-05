import {
  Grid,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Link as MuiLink,
} from "@material-ui/core";
import fs from "file-saver";
import {
  ListAltRounded as ListIcon,
  CloudDownload as DownloadIcon,
  MoreHoriz as MoreHorizIcon,
  Edit as EditIcon,
  Clear as ClearIcon,
} from "@material-ui/icons";
import { Remove as HorizontalRuleIcon } from "@material-ui/icons";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { Divider } from "@material-ui/core";
import useStyles from "../dashboard/styles";
import { Skeleton } from "@mui/material";
import React, { useState } from "react";
import { displayDateFormate } from "../../Services/DateFormate";
import { Typography } from "../../components/Wrappers/Wrappers";
import { Workbook } from "exceljs";

const displayValue = (value) =>
  value !== undefined && value !== null && value !== "" ? (
    value
  ) : (
    <HorizontalRuleIcon style={{ color: "#bdbdbd", fontSize: 18 }} />
  );

const MaintenanceTable = ({ maintenanceList, loading, car }) => {
  var classes = useStyles();
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuItem, setMenuItem_] = useState(null);
  const [detailMaintenance, setDetailMaintenance] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [page, setPage] = useState(0);

  const exportToCsv = (carObj) => {
    let workbook = new Workbook();

    let title = `           ${"Fuel Maintenance of"} ${car?.carName}-${
      car?.carNumber
    }`;

    let descriptionCenter = [
      // `${"Servicing Details"}`,
      // `${"Vehicle Details"}`,
      `${" "}`,
      `Service Center Name:${carObj.servicingCenterName}`,

      // ,`Invoice No:${carObj.invoiceNumber}`,
      // `Service Center GSTIN:,${" "}`,`Invoice Date:${displayDateFormate(
      // 	carObj.date,
      // )}`,
      // `${" "},Odometer:${carObj.reading}Km,${" "},Vehicle Reg.:${
      // 	selectCar.carNumber
      // }`,
      // ` `,
    ];

    let headers = [
      "sr.No",
      "Details of Service",
      "HSN SAC",
      "Unit Price",
      "Qty",
      "Final Price",
    ];

    let usersCsv = carObj.maintenances.reduce((acc, car, i) => {
      acc.push([
        `${i + 1}`,
        `${car.type}`,
        ` `,
        `${car.basicAmount}`,
        `${car.quantity}`,
        `${car.basicAmount}`,
      ]);
      return acc;
    }, []);

    let totalAmount = [
      `${" "}`,
      `${" "}`,
      `${" "}`,
      `${"CGST"}:${carObj.CGST}%`,
      `${"SGST"}:${carObj.SGST}%`,
      `${"Total"}:${carObj.totalAmount}`,
    ];

    let workSheet = workbook.addWorksheet("Maintenance Data");

    let titleRow = workSheet.addRow([title]);
    titleRow.font = {
      name: "Roboto sans-serif",
      family: 4,
      size: 12,
      bold: true,
    };

    let headerDescription = workSheet.addRow(descriptionCenter);
    headerDescription.font = {
      name: "Roboto sans-serif",
      family: 4,
      size: 8,
    };
    workSheet.mergeCells("B2:C2");

    workSheet.getCell("D2").value = `Servicing Date:${displayDateFormate(
      carObj.date,
    )}`;
    workSheet.addRow([]);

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

    const serviceCol = workSheet.getColumn(2);

    serviceCol.width = 20;

    usersCsv.forEach((d) => {
      let row = workSheet.addRow(d);
      let qty = row.getCell(5);
    });

    workSheet.addRow([]);
    let footer = workSheet.addRow(totalAmount);

    footer.font = {
      name: "Roboto sans-serif",
      family: 4,
      size: 10,
    };

    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      fs.saveAs(
        blob,
        `${car?.carNumber}_${displayDateFormate(
          carObj.date,
        )}_Maintenance_History.xlsx`,
      );
    });
  };

  return (
    <>
      {loading ? (
        <TableContainer>
          <Table stickyHeader className="mb-0">
            <TableHead>
              <TableRow>
                <TableCell>Invoice Number</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Reading(in KM)</TableCell>
                <TableCell>Servicing Center</TableCell>
                <TableCell>Tax</TableCell>
                <TableCell>Payment Mode</TableCell>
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
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Invoice Number</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Reading(in KM)</TableCell>
                  <TableCell>Servicing Center</TableCell>
                  <TableCell>Tax</TableCell>
                  <TableCell>Payment Mode</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {maintenanceList
                  .slice(page * 10, page * 10 + 10)
                  .map((m, i) => {
                    return (
                      <TableRow key={i}>
                        <TableCell>
                          {m.invoiceNumber ? (
                            <MuiLink
                              component="button"
                              variant="body2"
                              onClick={() => {
                                setDetailMaintenance(m);
                                setShowDetailModal(true);
                              }}
                              style={{
                                cursor: "pointer",
                                textDecoration: "none",
                                color: "#1976d2",
                                fontWeight: 500,
                              }}
                            >
                              {m.invoiceNumber}
                            </MuiLink>
                          ) : (
                            <HorizontalRuleIcon
                              style={{ color: "#bdbdbd", fontSize: 18 }}
                            />
                          )}
                        </TableCell>
                        <TableCell>
                          {displayValue(displayDateFormate(m.date))}
                        </TableCell>
                        <TableCell>{displayValue(m.reading)}</TableCell>
                        <TableCell>
                          {displayValue(m.servicingCenterName)}
                        </TableCell>
                        <TableCell>
                          <Typography>CGST:{m.CGST}%</Typography>
                          <Typography>SGST:{m.SGST}%</Typography>
                        </TableCell>
                        <TableCell>{displayValue(m.paymentMode)}</TableCell>
                        <TableCell>
                          <IconButton
                            onClick={(e) => {
                              setAnchorEl(e.currentTarget);
                              setMenuItem_(m);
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
            count={maintenanceList?.length || 0}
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
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => {
              setAnchorEl(null);
              setMenuItem_(null);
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
                const m = menuItem;
                setAnchorEl(null);
                setMenuItem_(null);
                setDetailMaintenance(m);
                setShowDetailModal(true);
              }}
              style={{ padding: "10px 20px" }}
            >
              <ListIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              View Details
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                const m = menuItem;
                setAnchorEl(null);
                setMenuItem_(null);
                exportToCsv(m);
              }}
              style={{ padding: "10px 20px" }}
            >
              <DownloadIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Download
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                const m = menuItem;
                setAnchorEl(null);
                setMenuItem_(null);
                window.location.href = `#/app/carMaintenance/edit/${car._id}/${m._id}`;
              }}
              style={{ padding: "10px 20px" }}
            >
              <EditIcon
                style={{ marginRight: 8, color: "#555" }}
                fontSize="small"
              />
              Edit
            </MenuItem>
          </Menu>
        </Paper>
      )}

      {/* Maintenance Details Modal */}
      <Dialog
        open={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setDetailMaintenance(null);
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
            <Typography variant="h6">Maintenance Details</Typography>
            <IconButton
              size="small"
              onClick={() => {
                setShowDetailModal(false);
                setDetailMaintenance(null);
              }}
            >
              <ClearIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {detailMaintenance && (
            <>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Invoice Number
                  </Typography>
                  <Typography variant="body1">
                    {displayValue(detailMaintenance.invoiceNumber)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Date
                  </Typography>
                  <Typography variant="body1">
                    {displayValue(displayDateFormate(detailMaintenance.date))}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Reading (in KM)
                  </Typography>
                  <Typography variant="body1">
                    {displayValue(detailMaintenance.reading)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Servicing Center
                  </Typography>
                  <Typography variant="body1">
                    {displayValue(detailMaintenance.servicingCenterName)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Payment Mode
                  </Typography>
                  <Typography variant="body1">
                    {displayValue(detailMaintenance.paymentMode)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Tax
                  </Typography>
                  <Typography variant="body1">
                    CGST: {detailMaintenance.CGST}% | SGST:{" "}
                    {detailMaintenance.SGST}%
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">
                    Total Amount
                  </Typography>
                  <Typography variant="body1" style={{ fontWeight: 600 }}>
                    {detailMaintenance.totalAmount != null
                      ? `₹${detailMaintenance.totalAmount}`
                      : "—"}
                  </Typography>
                </Grid>
              </Grid>

              {detailMaintenance.maintenances?.length > 0 && (
                <Box mt={2}>
                  <Divider style={{ marginBottom: 16 }} />
                  <Typography
                    variant="caption"
                    color="textSecondary"
                    style={{ marginBottom: 8, display: "block" }}
                  >
                    Service Items
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Sr. No</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Quantity</TableCell>
                          <TableCell>Amount</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {detailMaintenance.maintenances.map((item, idx) => (
                          <TableRow key={idx}>
                            <TableCell>{idx + 1}</TableCell>
                            <TableCell>{displayValue(item.type)}</TableCell>
                            <TableCell>{displayValue(item.quantity)}</TableCell>
                            <TableCell>
                              {displayValue(item.basicAmount)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MaintenanceTable;
