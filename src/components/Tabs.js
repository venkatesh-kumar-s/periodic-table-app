import React from "react";
import { makeStyles, tokens, TabList } from "@fluentui/react-components";
import {
  AirplaneRegular,
  AirplaneFilled,
  AirplaneTakeOffRegular,
  AirplaneTakeOffFilled,
  TimeAndWeatherRegular,
  TimeAndWeatherFilled,
  bundleIcon,
} from "@fluentui/react-icons";
import { TableCellsIcon } from "@heroicons/react/24/solid";
import OverviewIcon from "../assets/icons/OverviewIcon";
import ApplicationsIcon from "../assets/icons/ApplicationsIcon";
import AtomicStructureIcon from "../assets/icons/AtomicStructure";
import HistoryIcon from "../assets/icons/HistoryIcon";
import IsotopesIcon from "../assets/icons/IsotopesIcon";
import TriviaIcon from "../assets/icons/TriviaIcon";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import TabPanel from "@mui/lab/TabPanel";
import TabContext from "@mui/lab/TabContext";
import Overview from "./Overview";
import Applications from "./Applications";
import AtomicStructure from "./AtomicStructure";
import Isotopes from "./Isotopes";
import Trivia from "./Trivia";
import HistoryTab from "./History";

export const WithPanels = ({ element }) => {
  const [value, setValue] = React.useState("overview");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      value: "overview",
      label: "Overview",
      icon: (
        <img
          className="w-6"
          src="https://www.freeiconspng.com/uploads/summary-png-icon-3.png"
        />
      ),
    },
    {
      value: "applications",
      label: "Applications",
      icon: (
        <img
          className="w-4"
          src="https://www.pngarts.com/files/8/Apps-PNG-High-Quality-Image.png"
        />
      ),
    },
    {
      value: "atomic-structure",
      label: "Atomic Structure",
      icon: (
        <img
          className="w-4"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/3840px-React-icon.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
        />
      ),
    },
    {
      value: "history",
      label: "History",
      icon: (
        <img
          className="w-4"
          src="https://www.freeiconspng.com/uploads/history-icon-png--21.png"
        />
      ),
    },
    {
      value: "isotopes",
      label: "Isotopes",
      icon: (
        <img
          className="w-4"
          src="https://cdn-icons-png.flaticon.com/512/16831/16831105.png"
        />
      ),
    },
    {
      value: "trivia",
      label: "Trivia",
      icon: (
        <img
          className="w-4"
          src="https://cdn-icons-png.flaticon.com/512/5691/5691719.png"
        />
      ),
    },
  ];

  const TabPanels = [
    { value: "overview", content: <Overview element={element} /> },
    { value: "applications", content: <Applications element={element} /> },
    {
      value: "atomic-structure",
      content: <AtomicStructure element={element} />,
    },
    { value: "history", content: <HistoryTab element={element} /> },
    { value: "isotopes", content: <Isotopes element={element} /> },
    { value: "trivia", content: <Trivia element={element} /> },
  ];

  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid #ccc",
        borderRadius: "8px",
        margin: "0 0.5rem",
        color: "white",
      }}
    >
      <Box sx={{ width: "100%" }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: "divider", color: "white" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              textColor="secondary"
              indicatorColor="secondary"
              aria-label="secondary tabs example"
            >
              {tabs.map((tab) => (
                <Tab
                  iconPosition="start"
                  icon={tab.icon}
                  value={tab.value}
                  label={tab.label}
                  sx={{
                    color: "white",
                    textTransform: "capitalize",
                    borderBottom: "2px solid #ffffff10",
                    height: "10px",
                    fontSize: "medium",
                  }}
                />
              ))}
            </Tabs>
            {TabPanels.map((panel) => (
              <TabPanel key={panel.value} value={panel.value}>
                {panel.content}
              </TabPanel>
            ))}
          </Box>
        </TabContext>
      </Box>
    </div>
  );
};
