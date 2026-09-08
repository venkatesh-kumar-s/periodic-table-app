import { Card } from "@fluentui/react-components";
import {
  Box,
  CardActionArea,
  CardContent,
  Paper,
  Typography,
} from "@mui/material";
import React from "react";
import { CalendarIcon } from "../assets/icons/CalendarIcon";
import { HashIcon } from "../assets/icons/CASNumberIcon";
import {
  MountainIcon,
  NaturalAbundanceIcon,
} from "../assets/icons/NaturalAbundance";
import {
  CrystalStructureIcon,
  StructureIcon,
} from "../assets/icons/CrystalStructure";
import { AtomicRadiusIcon, RadiusIcon } from "../assets/icons/AtomicRadius";
import {
  BalanceIcon,
  ElectronegativityIcon,
  HalfFilledBalanceIcon,
} from "../assets/icons/Electronegativity";
import { CubeIcon, DensityIcon } from "../assets/icons/Density";
import { DiscoveredByIcon, UserIcon } from "../assets/icons/DiscoveredBy";
import { DiamondIcon, HardnessIcon } from "../assets/icons/Hardness";
import { BoltIcon } from "../assets/icons/ElectricalConductivity";
import {
  ThermalConductivityIcon,
  ThermometerIcon,
} from "../assets/icons/ThermalConductivity";
import {
  OxidationStateIcon,
  OxidationStatesIcon,
  RotateIcon,
} from "../assets/icons/OxidationStates";

const Overview = ({ element }) => {
  const cards = [
    {
      id: 1,
      title: "Discovery Year",
      description: element.keyProperties.discoveryYear,
      icon: CalendarIcon,
    },
    {
      id: 2,
      title: "Discovered By",
      description: element.keyProperties.discoveredBy,
      icon: DiscoveredByIcon,
    },
    {
      id: 3,
      title: "Density",
      description: element.keyProperties.density,
      icon: DensityIcon,
    },
    {
      id: 1,
      title: "Electronegativity",
      description: element.keyProperties.electronegativity,
      icon: ElectronegativityIcon,
    },
    {
      id: 2,
      title: "Atomic Radius",
      description: element.keyProperties.atomicRadius,
      icon: AtomicRadiusIcon,
    },
    {
      id: 3,
      title: "Hardness",
      description: element.keyProperties.hardness,
      icon: HardnessIcon,
    },
    {
      id: 1,
      title: "Electrical Conductivity",
      description: element.keyProperties.electricalConductivity,
      icon: BoltIcon,
    },
    {
      id: 2,
      title: "Thermal Conductivity",
      description: element.keyProperties.thermalConductivity,
      icon: ThermalConductivityIcon,
    },
    {
      id: 3,
      title: "Oxidation States",
      description: element.keyProperties.oxidationStates,
      icon: OxidationStateIcon,
    },
    {
      id: 1,
      title: "Crystal Structure",
      description: element.keyProperties.crystalStructure,
      icon: CrystalStructureIcon,
    },
    {
      id: 2,
      title: "Natural Abundance",
      description: element.keyProperties.naturalAbundance,
      icon: NaturalAbundanceIcon,
    },
    {
      id: 3,
      title: "CAS Number",
      description: element.keyProperties.casNumber,
      icon: HashIcon,
    },
  ];
  return (
    <div>
      <Typography variant="h6" component="h6" gutterBottom>
        Key Properties
      </Typography>
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 2,
          marginTop: 2,
        }}
      >
        {cards.map((card, index) => (
          <Paper
            key={card.id}
            style={{
              width: "100%",
              height: "6rem",
              borderRadius: "8px",
              overflow: "hidden",
              border: "none",
              backgroundColor: "#ffffff10",
            }}
          >
            <div style={{ display: "flex", height: "100%" }}>
              <div
                style={{
                  width: "30%",
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {<card.icon />}
              </div>
              <div
                style={{
                  margin: "auto",
                  width: "100%",
                }}
              >
                <Typography
                  variant="body2"
                  component="p"
                  style={{ color: "gray" }}
                >
                  {card.title}
                </Typography>
                <Typography
                  variant="body1"
                  component="h6"
                  style={{ color: "whitesmoke" }}
                >
                  {card.description}
                </Typography>
              </div>
            </div>
          </Paper>
        ))}
      </Box>
    </div>
  );
};

export default Overview;
