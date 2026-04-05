import React, { useEffect, useState } from "react";
import {
  Grid,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
} from "@material-ui/core";
import {
  Search as SearchIcon,
  AddCircle as AddIcon,
  Clear as ClearIcon,
} from "@material-ui/icons";
import PageTitle from "../../components/PageTitle/PageTitle";
import Widget from "../../components/Widget/Widget";
import DriversTable from "./DriversTable";
import AddDriverForm from "./Add/AddDriverForm";
import { useDispatch } from "react-redux";
import { getDriversList } from "../../Actions/driverActions";
import { getCarList } from "../../Actions/carActions";
import { TextField } from "@mui/material";

const DriversList = () => {
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("active");
  const [addDriverOpen, setAddDriverOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(getDriversList(keyword, currentPage, 10, status));
  }, [dispatch, keyword, currentPage, status]);

  useEffect(() => {
    dispatch(getCarList("", 1, 1000, ""));
  }, [dispatch]);

  return (
    <>
      <PageTitle title="Drivers List" />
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
                placeholder="Name, mobile..."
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

              <TextField
                label="Status"
                variant="outlined"
                size="small"
                select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setCurrentPage(1);
                }}
                style={{ minWidth: 180 }}
                SelectProps={{
                  MenuProps: {
                    anchorOrigin: { vertical: "bottom", horizontal: "left" },
                    transformOrigin: { vertical: "top", horizontal: "left" },
                    PaperProps: { style: { maxHeight: 300, marginTop: 4 } },
                  },
                }}
                InputProps={{
                  endAdornment: status ? (
                    <InputAdornment position="end" style={{ marginRight: 16 }}>
                      <IconButton
                        size="small"
                        onClick={() => setStatus("")}
                        style={{ padding: 2 }}
                      >
                        <ClearIcon style={{ fontSize: 18 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </TextField>

              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={() => setAddDriverOpen(true)}
                style={{ marginLeft: "auto" }}
              >
                ADD DRIVER
              </Button>
            </div>
          }
          upperTitle
          noBodyPadding
        >
          <DriversTable
            page={currentPage}
            onPageChange={setCurrentPage}
            status={status}
          />
        </Widget>
      </Grid>
      {addDriverOpen && (
        <AddDriverForm
          open={addDriverOpen}
          onClose={() => setAddDriverOpen(false)}
        />
      )}
    </>
  );
};

export default DriversList;
