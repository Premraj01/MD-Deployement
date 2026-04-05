import bcrypt from "bcryptjs";

const admins = [
  {
    name: "John Doe",
    mobileNumber: "9975619978",
    password: bcrypt.hashSync("123456", 10),
  },
];

export default admins;
