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
import CarsTable from "./CarsTable";
import AddCarForm from "./Add/AddCarForm1";
import { useDispatch } from "react-redux";
import { getCarList } from "../../Actions/carActions";
import { TextField } from "@mui/material";

const CarsList = () => {
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [addCarOpen, setAddCarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(getCarList(keyword, currentPage, 10, statusFilter));
  }, [dispatch, keyword, currentPage, statusFilter]);

  return (
    <>
      <PageTitle title="Cars List" />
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
                placeholder="Car name, number..."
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
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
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
                  endAdornment: statusFilter ? (
                    <InputAdornment position="end" style={{ marginRight: 16 }}>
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
                <MenuItem value="assigned">Assigned</MenuItem>
                <MenuItem value="unassigned">Unassigned</MenuItem>
              </TextField>

              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={() => setAddCarOpen(true)}
                style={{ marginLeft: "auto" }}
              >
                ADD CAR
              </Button>
            </div>
          }
          upperTitle
          noBodyPadding
        >
          <CarsTable page={currentPage} onPageChange={setCurrentPage} />
        </Widget>
      </Grid>
      {addCarOpen && (
        <AddCarForm open={addCarOpen} onClose={() => setAddCarOpen(false)} />
      )}
    </>
  );
};

export default CarsList;
