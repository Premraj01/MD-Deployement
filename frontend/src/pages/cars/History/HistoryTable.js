import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@material-ui/core";
import { Skeleton } from "@mui/material";
import React from "react";
import {
  CheckCircle as AcceptIcon,
  Cancel as CloseIcon,
} from "@material-ui/icons";
import { Typography } from "../../../components/Wrappers/Wrappers";
import { displayDateFormate } from "../../../Services/DateFormate";
import useStyles from "../../dashboard/styles";
import { Remove as HorizontalRuleIcon } from "@material-ui/icons";

const displayValue = (value) =>
  value !== undefined && value !== null && value !== "" ? (
    value
  ) : (
    <HorizontalRuleIcon style={{ color: "#bdbdbd", fontSize: 18 }} />
  );

const HistoryTable = ({ journeys, car, loading, carLoading }) => {
  var classes = useStyles();
  return (
    <>
      {loading || carLoading ? (
        <Paper sx={{ width: "100%", overflow: "hidden", height: "200px" }}>
          <TableContainer>
            <Table stickyHeader className="mb-0">
              <TableHead>
                <TableRow>
                  <TableCell>Date </TableCell>
                  <TableCell>Journey Description</TableCell>
                  <TableCell>Start Reading</TableCell>
                  <TableCell>End Reading</TableCell>
                  <TableCell>Total Day Km Running</TableCell>
                  <TableCell> Start Time</TableCell>
                  <TableCell> End Time</TableCell>
                  <TableCell>Total Hours</TableCell>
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
                  <TableCell>Date </TableCell>
                  <TableCell>Journey Description</TableCell>
                  <TableCell>Start Reading</TableCell>
                  <TableCell>End Reading</TableCell>
                  <TableCell>Total Day Km Running</TableCell>
                  <TableCell> Start Time</TableCell>
                  <TableCell> End Time</TableCell>
                  <TableCell>Total Hours</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {journeys?.map((j, i) => {
                  if (j.journey.status !== "pending") {
                    return (
                      <TableRow key={j._id}>
                        <TableCell>
                          {displayValue(
                            displayDateFormate(j.journey.journeyDate),
                          )}
                        </TableCell>
                        <TableCell>
                          {displayValue(
                            j.journey.startDestination?.replace(",", " "),
                          )}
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

                        <TableCell>{displayValue(10)}</TableCell>
                        <TableCell>{displayValue(8)}</TableCell>
                        <TableCell>{displayValue(10)}</TableCell>
                      </TableRow>
                    );
                  }
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </>
  );
};

export default HistoryTable;
