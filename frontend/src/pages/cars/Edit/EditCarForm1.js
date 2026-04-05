import {
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button as MuiButton,
} from "@material-ui/core";
import {
  Avatar,
  Badge,
  Box,
  Divider,
  InputAdornment,
  Modal,
  Paper,
  Stack,
  TextField,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { DatePicker, LocalizationProvider, LoadingButton } from "@mui/lab";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import React, { useEffect, useState } from "react";
import CarFormSteps from "../../../components/CarForm/CarEditFormSteps";
import PageTitle from "../../../components/PageTitle/PageTitle";
import {
  getCarDetails,
  getCarList,
  saveStep1Details,
  updateCar,
} from "../../../Actions/carActions";
import { FaCar as CarIcon } from "react-icons/fa";
import { AiOutlineFieldNumber as NumberIcon } from "react-icons/ai";
import {
  PermContactCalendar as ContactIcon,
  Person as PersonIcon,
  Assignment as LicenseIcon,
  Assignment as DocumentIcon,
  CameraFront as ImageIcon,
  NavigateNext as NextIcon,
  Cancel as CloseIcon,
  Save as SaveIcon,
  BackupRounded as SubmitIcon,
} from "@material-ui/icons";
import { AppConst } from "../../../constants/appConstants";
import axios from "axios";
import { Link, useHistory, useParams } from "react-router-dom";
import { Typography } from "../../../components/Wrappers/Wrappers";
import { CAR_UPDATE_RESET } from "../../../constants/carConstants";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
};

const EditCarForm1 = ({ open, onClose, carId: propCarId }) => {
  const { id: paramId } = useParams();
  const id = propCarId || paramId;
  const history = useHistory();
  const dispatch = useDispatch();
  const isModal = open !== undefined;

  const [carStatus, setCarStatus] = useState("");
  const [carName, setCarName] = useState("");
  const [carNumber, setCarNumber] = useState("");
  const [carImage, setCarImage] = useState("");
  const [carImageUploading, setCarImageUploading] = useState("");
  const [imageModal, setImageModal] = useState(false);
  const [modalImage, setModalImage] = useState("");

  const [carFitnessStartDate, setCarFitnessStartDate] = useState(null);
  const [carFitnessEndDate, setCarFitnessEndDate] = useState(null);
  const [carFitnessImage, setCarFitnessImage] = useState("");
  const [carFitnessImageUploading, setCarFitnessImageUploading] = useState("");

  const [carPurchaseInvoice, setCarPurchaseInvoice] = useState("");
  const [carPurchaseInvoiceDate, setCarPurchaseInvoiceDate] = useState(null);
  const [carPurchaseInvoiceUploading, setCarPurchaseInvoiceUploading] =
    useState("");

  const [PUCNumber, setPUCNumber] = useState("");
  const [PUCStartDate, setPUCStartDate] = useState(null);
  const [PUCEndDate, setPUCEndDate] = useState(null);
  const [PUCImageUploading, setPUCImageUploading] = useState("");
  const [PUCImage, setPUCImage] = useState("");

  const [insuranceNumber, setInsuranceNumber] = useState("");
  const [insuranceStartDate, setInsuranceStartDate] = useState(null);
  const [insuranceEndDate, setInsuranceEndDate] = useState(null);
  const [insuranceImage, setInsuranceImage] = useState("");
  const [insuranceImageUploading, setInsuranceImageUploading] = useState("");

  const [carRCTCNo, setCarRCTCNo] = useState("");
  const [carRCTCImage, setCarRCTCImage] = useState("");
  const [carRCTCImageUploading, setCarRCTCImageUploading] = useState("");

  const [RCBookImage, setRCBookImage] = useState("");
  const [RCNumber, setRCNumber] = useState("");
  const [carRCImageUploading, setCarRCImageUploading] = useState("");

  const carDetails = useSelector((state) => state.carDetails);
  const { loading, error, car } = carDetails;

  const carUpdate = useSelector((state) => state.carUpdate);
  const { success: successUpdate } = carUpdate;

  useEffect(() => {
    if (isModal && successUpdate) {
      dispatch({ type: CAR_UPDATE_RESET });
      onClose();
      return;
    }
    dispatch(getCarList("", 1, 1000, ""));

    if (!car.carName || car._id !== id) {
      dispatch(getCarDetails(id));
    } else {
      setCarName(car.carName);
      setCarNumber(car.carNumber);
      setCarImage(car.carImage);

      setCarPurchaseInvoiceDate(car.carPurchaseInvoiceDate);
      setCarPurchaseInvoice(car.carPurchaseInvoice);

      setCarFitnessStartDate(car.carFitnessStartDate);
      setCarFitnessEndDate(car.carFitnessEndDate);

      setCarFitnessImage(car.carFitnessImage);
      setPUCStartDate(car.PUCStartDate);
      setPUCEndDate(car.PUCEndDate);
      setPUCNumber(car.PUCNumber);
      setPUCImage(car.PUCImage);
      setRCNumber(car.RCNumber);
      setInsuranceNumber(car.insuranceNumber);
      setInsuranceStartDate(car.insuranceStartDate);
      setInsuranceEndDate(car.insuranceEndDate);
      setInsuranceImage(car.insuranceImage);

      setCarRCTCNo(car.carRCTCNo);
      setCarRCTCImage(car.carRCTCImage);
      setRCNumber(car.RCNumber);
      setRCBookImage(car.RCBookImage);
      setCarStatus(car.carStatus);
    }
  }, [id, dispatch, car, error, isModal, successUpdate]);

  const updateForm1 = (e) => {
    if (e) e.preventDefault();
    dispatch(
      updateCar({
        _id: id,
        carName,
        carNumber,
        carImage,
        carRCTCNo,
        carRCTCImage,
        RCNumber,
        RCBookImage,
        PUCNumber,
        PUCImage,
        PUCStartDate,
        PUCEndDate,
        insuranceNumber,
        insuranceImage,
        insuranceStartDate,
        insuranceEndDate,
        carFitnessImage,
        carFitnessStartDate,
        carFitnessEndDate,
        carPurchaseInvoice,
        carPurchaseInvoiceDate,
        carStatus,
      }),
    );
  };
  const hasNumber = (str) => {
    return /\d/.test(str);
  };

  // Step 2 fields (PUC, Insurance, RCTC, RC) for modal mode
  const step2Fields = (
    <>
      <Divider style={{ margin: "16px 0" }} />
      <Grid
        container
        alignItems="center"
        justify="space-between"
        direction="row"
        spacing={4}
      >
        <Grid item xs={3}>
          <Stack>
            <TextField
              id="PUC-name"
              name="pucName"
              label="PUC Number"
              type="text"
              value={PUCNumber}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <DocumentIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => setPUCNumber(e.target.value)}
            />
          </Stack>
        </Grid>
        <Grid item xs={3}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="PUC Start Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                value={PUCStartDate}
                onChange={(newValue) => setPUCStartDate(newValue)}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>
        <Grid item xs={3}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="PUC End Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                minDate={PUCStartDate}
                value={PUCEndDate}
                onChange={(newValue) => setPUCEndDate(newValue)}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>
        <Grid item xs={3}>
          {PUCImage ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setPUCImage("")}
                  style={{ fontSize: "18px", color: "red", cursor: "pointer" }}
                />
              }
            >
              <Avatar
                alt="PUC"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(PUCImage);
                }}
                src={`${PUCImage}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !PUCImageUploading ? (
            <Stack>
              <TextField
                id="puc-image"
                name="pucImage"
                label="PUC Image"
                accept="image/*"
                type="file"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];
                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File(
                    [blob],
                    `${carName}_${carNumber}_PUC`,
                    { type: file.type },
                  );
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setPUCImageUploading(true);
                  try {
                    const config = {
                      headers: { "Content-Type": "multipart/form-data" },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setPUCImage(data);
                    setPUCImageUploading(false);
                  } catch (error) {
                    setPUCImageUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{ color: "green" }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
      </Grid>
      <Divider style={{ margin: "16px 0" }} />
      <Grid
        container
        alignItems="center"
        justify="space-between"
        direction="row"
        spacing={4}
      >
        <Grid item xs={3}>
          <Stack>
            <TextField
              id="Insurance-name"
              name="insuranceName"
              label="Insurance Number"
              type="text"
              value={insuranceNumber}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <DocumentIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => setInsuranceNumber(e.target.value)}
            />
          </Stack>
        </Grid>
        <Grid item xs={3}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="Insurance Start Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                value={insuranceStartDate}
                onChange={(newValue) => setInsuranceStartDate(newValue)}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>
        <Grid item xs={3}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="Insurance End Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                minDate={insuranceStartDate}
                value={insuranceEndDate}
                onChange={(newValue) => setInsuranceEndDate(newValue)}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>
        <Grid item xs={3}>
          {insuranceImage ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setInsuranceImage("")}
                  style={{ fontSize: "18px", color: "red", cursor: "pointer" }}
                />
              }
            >
              <Avatar
                alt="Insurance"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(insuranceImage);
                }}
                src={`${insuranceImage}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !insuranceImageUploading ? (
            <Stack>
              <TextField
                id="insurance-image"
                name="insuranceImage"
                label="Insurance Image"
                accept="image/*"
                type="file"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];
                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File(
                    [blob],
                    `${carName}_${carNumber}_insurance`,
                    { type: file.type },
                  );
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setInsuranceImageUploading(true);
                  try {
                    const config = {
                      headers: { "Content-Type": "multipart/form-data" },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setInsuranceImage(data);
                    setInsuranceImageUploading(false);
                  } catch (error) {
                    setInsuranceImageUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{ color: "green" }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
      </Grid>
      <Divider style={{ margin: "16px 0" }} />
      <Grid
        container
        alignItems="center"
        justify="space-between"
        direction="row"
        spacing={4}
      >
        <Grid item xs={3}>
          <Stack>
            <TextField
              id="RCTC-number"
              name="rctcNumber"
              label="RCTC Number"
              type="text"
              value={carRCTCNo}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <DocumentIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => setCarRCTCNo(e.target.value)}
            />
          </Stack>
        </Grid>
        <Grid item xs={3}>
          {carRCTCImage ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setCarRCTCImage("")}
                  style={{ fontSize: "18px", color: "red", cursor: "pointer" }}
                />
              }
            >
              <Avatar
                alt="RCTC"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(carRCTCImage);
                }}
                src={`${carRCTCImage}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !carRCTCImageUploading ? (
            <Stack>
              <TextField
                id="rctc-image"
                name="rctcImage"
                label="RCTC Image"
                accept="image/*"
                type="file"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];
                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File(
                    [blob],
                    `${carName}_${carNumber}_RCTC`,
                    { type: file.type },
                  );
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setCarRCTCImageUploading(true);
                  try {
                    const config = {
                      headers: { "Content-Type": "multipart/form-data" },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setCarRCTCImage(data);
                    setCarRCTCImageUploading(false);
                  } catch (error) {
                    setCarRCTCImageUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{ color: "green" }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
        <Grid item xs={3}>
          <Stack>
            <TextField
              id="RC-number"
              name="rcNumber"
              label="RC Number"
              type="text"
              value={RCNumber}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <DocumentIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => setRCNumber(e.target.value)}
            />
          </Stack>
        </Grid>
        <Grid item xs={3}>
          {RCBookImage ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setRCBookImage("")}
                  style={{ fontSize: "18px", color: "red", cursor: "pointer" }}
                />
              }
            >
              <Avatar
                alt="RC"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(RCBookImage);
                }}
                src={`${RCBookImage}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !carRCImageUploading ? (
            <Stack>
              <TextField
                id="rc-image"
                name="rcImage"
                label="RC Image"
                accept="image/*"
                type="file"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];
                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File([blob], `${carName}_${carNumber}_RC`, {
                    type: file.type,
                  });
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setCarRCImageUploading(true);
                  try {
                    const config = {
                      headers: { "Content-Type": "multipart/form-data" },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setRCBookImage(data);
                    setCarRCImageUploading(false);
                  } catch (error) {
                    setCarRCImageUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{ color: "green" }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
      </Grid>
    </>
  );

  const formContent = (
    <>
      <Grid
        container
        alignItems="center"
        justify="space-between"
        direction="row"
        spacing={4}
      >
        <Grid item xs={4}>
          <Stack>
            <TextField
              id="car-name"
              name="carName"
              label="Car Name"
              type="text"
              value={carName}
              helperText={
                carName
                  ? !hasNumber(carName)
                    ? ""
                    : "Only Numbers are allowed"
                  : ""
              }
              error={carName ? (!hasNumber(carName) ? false : true) : false}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CarIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => {
                setCarName(e.target.value);
              }}
              required
            />
          </Stack>
        </Grid>
        <Grid item xs={4}>
          <Stack>
            <TextField
              id="car-number"
              name="carNumber"
              label="Car Number"
              type="text"
              value={carNumber}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <NumberIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => {
                setCarNumber(e.target.value);
              }}
              required
            />
          </Stack>
        </Grid>
        <Grid item xs={4}>
          {carImage ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setCarImage("")}
                  style={{
                    fontSize: "18px",
                    color: "red",
                    cursor: "pointer",
                  }}
                />
              }
            >
              <Avatar
                alt="Remy Sharp"
                style={{
                  cursor: "pointer",
                }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(carImage);
                }}
                src={`${carImage}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !carImageUploading ? (
            <Stack>
              <TextField
                id="car-image"
                name="carImage"
                label="Car Image"
                accept="image/*"
                type="file"
                disabled={
                  carName.length > 0 && carNumber.length > 0 ? false : true
                }
                helperText={
                  carName.length > 0 && carNumber.length > 0
                    ? ""
                    : "Please Enter Car Name and Number"
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];

                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File(
                    [blob],
                    `${carName}_${carNumber}_image`,
                    {
                      type: file.type,
                    },
                  );
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setCarImageUploading(true);
                  try {
                    const config = {
                      headers: {
                        "Content-Type": "multipart/form-data",
                      },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setCarImage(data);

                    setCarImageUploading(false);
                  } catch (error) {
                    setCarImageUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{
                  color: "green",
                }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
      </Grid>
      <Divider style={{ margin: "16px 0" }} />
      <Grid
        container
        alignItems="center"
        justify="space-between"
        direction="row"
        spacing={4}
      >
        <Grid item xs={4}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="Fitness Start Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                value={carFitnessStartDate}
                onChange={(newValue) => {
                  setCarFitnessStartDate(newValue);
                }}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>
        <Grid item xs={4}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="Fitness End Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                minDate={carFitnessStartDate}
                value={carFitnessEndDate}
                onChange={(newValue) => {
                  setCarFitnessEndDate(newValue);
                }}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>
        <Grid item xs={4}>
          {carFitnessImage ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setCarFitnessImage("")}
                  style={{
                    fontSize: "18px",
                    color: "red",
                    cursor: "pointer",
                  }}
                />
              }
            >
              <Avatar
                alt="Remy Sharp"
                style={{
                  cursor: "pointer",
                }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(carFitnessImage);
                }}
                src={`${carFitnessImage}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !carFitnessImageUploading ? (
            <Stack>
              <TextField
                id="fitness-image"
                name="fitness"
                label="Fitness Image"
                accept="image/*"
                type="file"
                disabled={
                  carName.length > 0 && carNumber.length > 0 ? false : true
                }
                helperText={
                  carName.length > 0 && carNumber.length > 0
                    ? ""
                    : "Please Enter Car Name and Number"
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];

                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File(
                    [blob],
                    `${carName}_${carNumber}_Fitness`,
                    {
                      type: file.type,
                    },
                  );
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setCarFitnessImageUploading(true);
                  try {
                    const config = {
                      headers: {
                        "Content-Type": "multipart/form-data",
                      },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setCarFitnessImage(data);

                    setCarFitnessImageUploading(false);
                  } catch (error) {
                    setCarFitnessImageUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{
                  color: "green",
                }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
      </Grid>
      <Divider style={{ margin: "16px 0" }} />
      <Grid
        container
        alignItems="center"
        justify="space-between"
        direction="row"
        spacing={4}
      >
        <Grid item xs={4}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack>
              <DatePicker
                label="Purchase Date"
                renderInput={(params) => <TextField {...params} />}
                inputFormat="dd/MM/yyyy"
                clearable={true}
                value={carPurchaseInvoiceDate}
                onChange={(newValue) => {
                  setCarPurchaseInvoiceDate(newValue);
                }}
              />
            </Stack>
          </LocalizationProvider>
        </Grid>

        <Grid item xs={4}>
          {carPurchaseInvoice ? (
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              badgeContent={
                <CloseIcon
                  onClick={() => setCarPurchaseInvoice("")}
                  style={{
                    fontSize: "18px",
                    color: "red",
                    cursor: "pointer",
                  }}
                />
              }
            >
              <Avatar
                alt="Remy Sharp"
                style={{
                  cursor: "pointer",
                }}
                onClick={() => {
                  setImageModal(true);
                  setModalImage(carPurchaseInvoice);
                }}
                src={`${carPurchaseInvoice}`}
                sx={{ boxShadow: 4 }}
              />
            </Badge>
          ) : !carPurchaseInvoiceUploading ? (
            <Stack>
              <TextField
                id="Purchase-image"
                name="Purchase"
                label="Purchase Invoice Image"
                accept="image/*"
                type="file"
                disabled={
                  carName.length > 0 && carNumber.length > 0 ? false : true
                }
                helperText={
                  carName.length > 0 && carNumber.length > 0
                    ? ""
                    : "Please Enter Car Name and Number"
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  ),
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];

                  var blob = file.slice(0, file.size, file.type);
                  var newFile = new File(
                    [blob],
                    `${carName}_${carNumber}_Purchase`,
                    {
                      type: file.type,
                    },
                  );
                  const formData = new FormData();
                  formData.append("image", newFile);
                  setCarPurchaseInvoiceUploading(true);
                  try {
                    const config = {
                      headers: {
                        "Content-Type": "multipart/form-data",
                      },
                    };
                    const { data } = await axios.post(
                      `${AppConst.BASE_URL}/api/upload/car/profile/${carNumber}`,
                      formData,
                      config,
                    );
                    setCarPurchaseInvoice(data);

                    setCarPurchaseInvoiceUploading(false);
                  } catch (error) {
                    setCarPurchaseInvoiceUploading(false);
                  }
                }}
              />
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <LoadingButton
                loading
                loadingPosition="start"
                startIcon={<SaveIcon />}
                variant="outlined"
                style={{
                  color: "green",
                }}
              >
                Uploading...
              </LoadingButton>
            </Stack>
          )}
        </Grid>
        <Grid item xs={4}></Grid>
      </Grid>
    </>
  );

  const imageModalContent = (
    <Modal
      open={imageModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Grid
          container
          direction="row"
          justify="space-between"
          alignItems="center"
        >
          <Grid item xs={11}></Grid>
          <Grid item xs={1}>
            <Typography style={{ margin: "6px", fontWidth: "bold" }}>
              <CloseIcon
                style={{ cursor: "pointer" }}
                onClick={() => setImageModal(false)}
              />
            </Typography>
          </Grid>
        </Grid>
        <img
          alt=""
          style={{ height: "100%", width: "100%" }}
          src={`${modalImage}`}
        />
      </Box>
    </Modal>
  );

  if (isModal) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle style={{ paddingBottom: 0 }} disableTypography>
          <Typography variant="h6" style={{ fontWeight: 700 }}>
            Edit Car
          </Typography>
        </DialogTitle>
        <DialogContent style={{ paddingTop: 16 }}>
          <form
            id="edit-car-form"
            onSubmit={updateForm1}
            style={{ paddingTop: "2%" }}
          >
            {formContent}
            {step2Fields}
          </form>
          {imageModalContent}
        </DialogContent>
        <DialogActions
          style={{ padding: "12px 24px", justifyContent: "flex-end" }}
        >
          <MuiButton
            onClick={onClose}
            style={{
              textTransform: "none",
              color: "#555",
              fontWeight: 700,
              marginRight: 8,
            }}
          >
            Cancel
          </MuiButton>
          <MuiButton
            type="submit"
            form="edit-car-form"
            variant="contained"
            color="primary"
            style={{ textTransform: "none" }}
            endIcon={<SaveIcon />}
          >
            Update
          </MuiButton>
        </DialogActions>
      </Dialog>
    );
  }

  return (
    <>
      <PageTitle title="Edit Car Form" />
      <Paper>
        <CarFormSteps step1 step2 id={id} />
        <form
          style={{ paddingTop: "4%", paddingLeft: "4%", paddingRight: "4%" }}
          onSubmit={updateForm1}
        >
          {formContent}
          <Grid
            container
            align="center"
            justify="center"
            alignItems="center"
            spacing={1}
            style={{ padding: "6px" }}
          >
            <Grid item xs={4}></Grid>
            <Grid item xs={1}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                endIcon={<SaveIcon />}
              >
                Update
              </Button>
            </Grid>
            <Grid item xs={1}></Grid>
            <Grid item xs={1}>
              <Link to={`/app/cars/edit2/${id}`}>
                <Button
                  variant="contained"
                  color="primary"
                  endIcon={<NextIcon />}
                ></Button>
              </Link>
            </Grid>
            <Grid item xs={4}></Grid>
          </Grid>
        </form>
        {imageModalContent}
      </Paper>
    </>
  );
};

export default EditCarForm1;
