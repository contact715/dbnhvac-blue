# DBN HVAC - Complete Site Map (Structure)

This document represents the full list of pages for the DBN HVAC website.

## 1. Main Pages (General)
- **Home** (Main Landing Page)
- **About Us** (Company History, Mission, Team)
- **Portfolio / Projects** (Case Studies Gallery)
- **Safety & Licensing** (OSHA, DOB, Insurance Info)
- **Contact Us** (General Inquiry, Office Locations)
- **FAQ** (Frequently Asked Questions)

## 2. Residential Services (Homeowners)
- **Residential Hub** (Overview of all residential services)
- **Cooling Services**
    - Central Air Installation
    - Ductless Mini-Splits
    - A/C Repair & Maintenance
- **Heating Services**
    - Boiler Installation & Repair
    - Furnaces & Heat Pumps
    - Radiant Floor Heating
- **Indoor Air Quality (IAQ)**
    - Air Purification
    - Humidification/Dehumidification
- **Smart Home Integration** (Thermostats, Zoning)
- **Residential Maintenance Plans** (Service Contracts)

## 3. Commercial Services (Enterprise/B2B)
- **Commercial Hub** (Overview of all commercial services)
- **Rooftop Units (RTU)**
    - Installation & Crane Ops
    - RTU Maintenance
- **VRF / VRV Systems**
    - System Design
    - Installation
- **New Construction / Design-Build**
    - Plan & Spec
    - Engineering Consulting
- **Building Management Systems (BMS)**
    - Automation & Controls
- **Commercial Maintenance**
    - Preventative Maintenance Contracts (PM)
    - Emergency Service

## 4. Resources & Support
- **Financing** (Consumer & Commercial Lending)
- **Utility Rebates** (ConEdison, National Grid programs)
- **Careers** (Job Openings)
- **Privacy Policy**
- **Terms of Service**

---

## Visual Hierarchy

```mermaid
graph TD
    Home[HOME PAGE]
    
    %% Main Branches
    Home --> Res[Residential Services]
    Home --> Comm[Commercial Services]
    Home --> About[About Us]
    Home --> Port[Portfolio]
    Home --> Contact[Contact Us]
    
    %% Residential Cluster
    Res --> ResCool[Cooling]
    Res --> ResHeat[Heating]
    Res --> ResIAQ[Air Quality]
    Res --> ResMaint[Maintenance Plans]
    
    %% Commercial Cluster
    Comm --> CommRTU[Rooftop Units]
    Comm --> CommVRF[VRF Systems]
    Comm --> CommBuild[Design-Build]
    Comm --> CommService[Service Contracts]
    
    %% Utilities
    Home --> Resources[Resources / Financing]
    Home --> Safety[Safety & Safety]
```
