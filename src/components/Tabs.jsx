import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useNavigate, useLocation } from "react-router-dom";

function LinkTab(props) {
  return (
    <Tab
      component="a"
      onClick={(event) => {
        event.preventDefault(); // prevent default anchor
        props.onNavigate(props.href); // use react-router
      }}
      aria-current={props.selected ? "page" : undefined}
      {...props}
    />
  );
}

LinkTab.propTypes = {
  selected: PropTypes.bool,
  onNavigate: PropTypes.func,
  href: PropTypes.string,
};

export default function NavTabs() {
  const navigate = useNavigate();
  const location = useLocation();

  // list of tab routes
  const tabRoutes = [
    "/neuro",
    "/legal-medicine",
    "/histology",
    "/physiology",
    "/ob",
    "/ophthalmology",
    "/ortho",
    "/pedia",
    "/pharmacology",
    "/psychiatry",
    "/surgery",
  ];

  // find the current tab index based on URL
  const currentTab = tabRoutes.indexOf(location.pathname);
  const [value, setValue] = React.useState(currentTab === -1 ? 0 : currentTab);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    navigate(tabRoutes[newValue]); // navigate when tab changes
  };

  return (
    <Box sx={{ width: "100%", borderBottom: 1, borderColor: "divider" }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable nav tabs"
      >
        <LinkTab label="Neuro" href="/neuro" onNavigate={navigate} selected={value === 0} />
        <LinkTab label="Legal Medicine" href="/legal-medicine" onNavigate={navigate} selected={value === 1} />
        <LinkTab label="Histology" href="/histology" onNavigate={navigate} selected={value === 2} />
        <LinkTab label="Ob" href="/ob" onNavigate={navigate} selected={value === 3} />
        <LinkTab label="Ophthalmology" href="/ophthalmology" onNavigate={navigate} selected={value === 4} />
        <LinkTab label="Orthopedics" href="/ortho" onNavigate={navigate} selected={value === 5} />
        <LinkTab label="Pediatrics" href="/pedia" onNavigate={navigate} selected={value === 6} />
        <LinkTab label="Pharmacology" href="/pharmacology" onNavigate={navigate} selected={value === 7} />
        <LinkTab label="Psychiatry" href="/psychiatry" onNavigate={navigate} selected={value === 8} />
        <LinkTab label="Surgery" href="/surgery" onNavigate={navigate} selected={value === 9} />
      </Tabs>
    </Box>
  );
}
