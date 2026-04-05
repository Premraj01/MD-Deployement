import React, { useState, useEffect } from "react";
import { Drawer, IconButton, List } from "@material-ui/core";
import { Close as ArrowBackIcon } from "@material-ui/icons";
import { useTheme } from "@material-ui/styles";
import { withRouter } from "react-router-dom";
import classNames from "classnames";

// styles
import useStyles from "./styles";

// components
import SidebarLink from "./components/SidebarLink/SidebarLink";
import { useDispatch, useSelector } from "react-redux";

// Material Symbols icon helper
const MSIcon = ({ name }) => (
  <span className="material-symbols-outlined">{name}</span>
);

const structure = [
  {
    id: 0,
    label: "Dashboard",
    link: "/app/dashboard",
    icon: <MSIcon name="dashboard" />,
  },
  {
    id: 1,
    label: "Drivers",
    link: "/app/drivers/list",
    icon: <MSIcon name="group" />,
  },
  {
    id: 2,
    label: "Cars",
    link: "/app/cars/list",
    icon: <MSIcon name="directions_car" />,
  },
  {
    id: 3,
    label: "Expenses",
    link: "/app/expenses",
    icon: <MSIcon name="account_balance" />,
  },
  {
    id: 4,
    label: "Fuel History",
    link: "/app/fuelhistory",
    icon: <MSIcon name="local_gas_station" />,
  },
  {
    id: 5,
    label: "Car Maintenance",
    link: "/app/carmaintenance",
    icon: <MSIcon name="engineering" />,
  },
  {
    id: 6,
    type: "divider",
  },
];

function Sidebar({ location }) {
  var classes = useStyles();
  var theme = useTheme();
  const dispatch = useDispatch();

  const layout = useSelector((state) => state.layout);
  const { isSidebarOpened } = layout;

  var [isPermanent, setPermanent] = useState(true);

  useEffect(function () {
    window.addEventListener("resize", handleWindowWidthChange);
    handleWindowWidthChange();
    return function cleanup() {
      window.removeEventListener("resize", handleWindowWidthChange);
    };
  });

  return (
    <Drawer
      variant={isPermanent ? "permanent" : "temporary"}
      className={classNames(classes.drawer, {
        [classes.drawerOpen]: isSidebarOpened,
        [classes.drawerClose]: !isSidebarOpened,
      })}
      classes={{
        paper: classNames({
          [classes.drawerOpen]: isSidebarOpened,
          [classes.drawerClose]: !isSidebarOpened,
        }),
      }}
      open={isSidebarOpened}
    >
      <div className={classes.toolbar} />
      <div className={classes.mobileBackButton}>
        <IconButton>
          <ArrowBackIcon
            classes={{
              root: classNames(classes.headerIcon, classes.headerIconCollapse),
            }}
          />
        </IconButton>
      </div>
      <List className={classes.sidebarList}>
        {structure.map((link) => (
          <SidebarLink
            key={link.id}
            location={location}
            isSidebarOpened={isSidebarOpened}
            {...link}
          />
        ))}
      </List>
    </Drawer>
  );

  // ##################################################################
  function handleWindowWidthChange() {
    var windowWidth = window.innerWidth;
    var breakpointWidth = theme.breakpoints.values.md;
    var isSmallScreen = windowWidth < breakpointWidth;

    if (isSmallScreen && isPermanent) {
      setPermanent(false);
    } else if (!isSmallScreen && !isPermanent) {
      setPermanent(true);
    }
  }
}

export default withRouter(Sidebar);
