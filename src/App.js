import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CompanyList from "./pages/CompanyList";
import AP from "./pages/AP";
import AP1 from "./pages/AP1";
import AP2 from "./pages/AP2";
import AP11 from "./pages/AP11";
import AP3 from "./pages/AP3";
import AP4 from "./pages/AP4";
import AP5 from "./pages/AP5";
import AP6 from "./pages/AP6";
import AP7 from "./pages/AP7";
import AP8 from "./pages/AP8";
import AP9 from "./pages/AP9";
import AP10 from "./pages/AP10";
import APFINAL1 from "./pages/APFINAL1";
import APFINAL2 from "./pages/APFINAL2";
import APFINAL3 from "./pages/APFINAL3";
import APFINAL4 from "./pages/APFINAL4";
import APFINAL5 from "./pages/APFINAL5";
import APFINAL6 from "./pages/APFINAL6";
import APFINAL7 from "./pages/APFINAL7";
import APFINAL8 from "./pages/APFINAL8";
import APFINAL9 from "./pages/APFINAL9";
import APFINAL10 from "./pages/APFINAL10";
import APFINAL11 from "./pages/APFINAL11";
import Login from "./pages/Login";
import MainHome from "./pages/MainHome";
import Home from "./pages/Home";
import TallyHome from "./pages/TallyHome";
import Store from "./pages/Store";
import Marketing from "./pages/Marketing";
import Annexure1 from "./pages/Annexure1";
import Annexure2 from "./pages/Annexure2";
import Annexure3 from "./pages/Annexure3";
import FinalData from "./pages/FinalData";
import IndentReport from "./pages/IndentReport";
import IndentReportView from "./pages/IndentReportView";
import StoreAnnexure2Final from "./pages/StoreAnnexure2Final";
import StoreAnnexure3Final from "./pages/StoreAnnexure3Final";
import StoreAnnexure18Final from "./pages/StoreAnnexure18Final";
import Annexure3Final from "./pages/Annexure3Final";
import AnnexureDownloads from "./pages/AnnexureDownloads";
import Annexure4Final from "./pages/Annexure4Final";
import Annexure5Final from "./pages/Annexure5Final";
import Annexure6Final from "./pages/Annexure6Final";
import Annexure7Final from "./pages/Annexure7Final";
import Annexure8Final from "./pages/Annexure8Final";
import PurchaseOrder from "./pages/PurchaseOrder";
import IndentReport1 from "./pages/IndentReport1";
import IndentReport2 from "./pages/IndentReport2";
import IndentReport3 from "./pages/IndentReport3";
import IndentReport4 from "./pages/IndentReport4";
import IssueSheet from "./pages/IssueSheet";
import IssueReportView from "./pages/IssueReportView";
import IssueReport1 from "./pages/IssueReport1";
import IssueReport2 from "./pages/IssueReport2";
import IssueReport3 from "./pages/IssueReport3";
import IssueReport4 from "./pages/IssueReport4";
import IssueDivisionFinal from "./pages/IssueDivisionFinal";
import Annexure3View from "./pages/Annexure3View";
import Annexure3FinalA from "./pages/Annexure3FinalA";
import Annexure3FinalB from "./pages/Annexure3FinalB";
import Annexure3FinalC from "./pages/Annexure3FinalC";
import IssueDivisionView from "./pages/IssueDivisionView";
import IssueDivision1 from "./pages/IssueDivision1";
import IssueDivision2 from "./pages/IssueDivision2";
import IssueDivision3 from "./pages/IssueDivision3";
import IssueDivision4 from "./pages/IssueDivision4";
import StoreAnnexure1 from "./pages/StoreAnnexure1";
import StoreAnnexure2 from "./pages/StoreAnnexure2";
import StoreAnnexure3 from "./pages/StoreAnnexure3";
import StoreAnnexure4 from "./pages/StoreAnnexure4";
import StoreAnnexure5 from "./pages/StoreAnnexure5";
import StoreAnnexure6 from "./pages/StoreAnnexure6";
import StoreAnnexure7 from "./pages/StoreAnnexure7";
import StoreAnnexure8 from "./pages/StoreAnnexure8";
import StoreAnnexure9 from "./pages/StoreAnnexure9";
import StoreAnnexure10 from "./pages/StoreAnnexure10";
import StoreAnnexure11 from "./pages/StoreAnnexure11";
import StoreAnnexure12 from "./pages/StoreAnnexure12";
import StoreAnnexure13 from "./pages/StoreAnnexure13";
import StoreAnnexure14 from "./pages/StoreAnnexure14";
import StoreAnnexure15 from "./pages/StoreAnnexure15";
import StoreAnnexure16 from "./pages/StoreAnnexure16";
import StoreAnnexure17 from "./pages/StoreAnnexure17";
import StoreAnnexure18 from "./pages/StoreAnnexure18";
import StoreAnnexure19 from "./pages/StoreAnnexure19";
import StoreAnnexure20 from "./pages/StoreAnnexure20";
import StoreAnnexure21 from "./pages/StoreAnnexure21";
import StoreAnnexure22 from "./pages/StoreAnnexure22";
import S1AFINAL1 from "./pages/S1AFINAL1.JSX";
import StoreAnnexure1Final from "./pages/StoreAnnexure1Final";
import StoreAnnexure4Final from "./pages/StoreAnnexure4Final";
import StoreAnnexure5Final from "./pages/StoreAnnexure5Final";
import StoreAnnexure6Final from "./pages/StoreAnnexure6Final";
import StoreAnnexure7Final from "./pages/StoreAnnexure7Final";
import StoreAnnexure8Final from "./pages/StoreAnnexure8Final";
import StoreAnnexure9Final from "./pages/StoreAnnexure9Final";
import StoreAnnexure10Final from "./pages/StoreAnnexure10Final";
import StoreAnnexure11Final from "./pages/StoreAnnexure11Final";
import StoreAnnexure12Final from "./pages/StoreAnnexure12Final";
import StoreAnnexure13Final from "./pages/StoreAnnexure13Final";
import StoreAnnexure14Final from "./pages/StoreAnnexure14Final";
import StoreAnnexure15Final from "./pages/StoreAnnexure15Final";
import StoreAnnexure16Final from "./pages/StoreAnnexure16Final";
import StoreAnnexure17Final from "./pages/StoreAnnexure17Final";
import StoreAnnexure19Final from "./pages/StoreAnnexure19Final";
import StoreAnnexure20Final from "./pages/StoreAnnexure20Final";
import StoreAnnexure21Final from "./pages/StoreAnnexure21Final";
import StoreAnnexure22Final from "./pages/StoreAnnexure22Final";
import Marketing1 from "./pages/Marketing1";
import Marketing2 from "./pages/Marketing2";
import Marketing3 from "./pages/Marketing3";
import Marketing4 from "./pages/Marketing4";
import Marketing5 from "./pages/Marketing5";
import Marketing6 from "./pages/Marketing6";
import Marketing7 from "./pages/Marketing7";
import Marketing8 from "./pages/Marketing8";
import Marketing9 from "./pages/Marketing9";
import Marketing10 from "./pages/Marketing10";
import MarketingFinal1 from "./pages/MarketingFinal1";
import MarketingFinal2 from "./pages/MarketingFinal2";
import MarketingFinal3 from "./pages/MarketingFinal3";
import MarketingFinal4 from "./pages/MarketingFinal4";
import MarketingFinal5 from "./pages/MarketingFinal5";
import MarketingFinal6 from "./pages/MarketingFinal6";
import MarketingFinal7 from "./pages/MarketingFinal7";
import MarketingFinal8 from "./pages/MarketingFinal8";
import MarketingFinal9 from "./pages/MarketingFinal9";
import MarketingFinal10 from "./pages/MarketingFinal10";
import WB from "./pages/WB";
import WB1 from "./pages/WB1";
import WB2 from "./pages/WB2";
import WB3 from "./pages/WB3";
import WB4 from "./pages/WB4";
import WB5 from "./pages/WB5";
import WB6 from "./pages/WB6";
import WB7 from "./pages/WB7";
import WB8 from "./pages/WB8";
import WB9 from "./pages/WB9";
import WB10 from "./pages/WB10";
import WB11 from "./pages/WB11";
import WB12 from "./pages/WB12";
import WB13 from "./pages/WB13";
import WB14 from "./pages/WB14";
import WB15 from "./pages/WB15";
import WB16 from "./pages/WB16";
import WB17 from "./pages/WB17";
import WB18 from "./pages/WB18";
import WB19 from "./pages/WB19";
import WBFINAL1 from "./pages/WBFINAL1";
import WBFINAL2 from "./pages/WBFINAL2";
import WBFINAL3 from "./pages/WBFINAL3";
import WBFINAL4 from "./pages/WBFINAL4";
import WBFINAL5 from "./pages/WBFINAL5";
import WBFINAL6 from "./pages/WBFINAL6";
import WBFINAL7 from "./pages/WBFINAL7";
import WBFINAL8 from "./pages/WBFINAL8";
import WBFINAL9 from "./pages/WBFINAL9";
import WBFINAL10 from "./pages/WBFINAL10";
import WBFINAL11 from "./pages/WBFINAL11";
import WBFINAL12 from "./pages/WBFINAL12";
import WBFINAL13 from "./pages/WBFINAL13";
import WBFINAL14 from "./pages/WBFINAL14";
import WBFINAL15 from "./pages/WBFINAL15";
import WBFINAL16 from "./pages/WBFINAL16";
import WBFINAL17 from "./pages/WBFINAL17";
import WBFINAL18 from "./pages/WBFINAL18";
import WBFINAL19 from "./pages/WBFINAL19";
import RM from "./pages/RM";
import RM1 from "./pages/RM1";
import RM2 from "./pages/RM2";
import RM3 from "./pages/RM3";
import RM4 from "./pages/RM4";
import RM5 from "./pages/RM5";
import RM6 from "./pages/RM6";
import RM7 from "./pages/RM7";
import RM8 from "./pages/RM8";
import RM9 from "./pages/RM9";
import RM10 from "./pages/RM10";
import RMFINAL1 from "./pages/RMFINAL1";
import RMFINAL2 from "./pages/RMFINAL2";
import RMFINAL3 from "./pages/RMFINAL3";
import RMFINAL4 from "./pages/RMFINAL4";
import RMFINAL5 from "./pages/RMFINAL5";
import RMFINAL6 from "./pages/RMFINAL6";
import RMFINAL7 from "./pages/RMFINAL7";
import RMFINAL8 from "./pages/RMFINAL8";
import RMFINAL9 from "./pages/RMFINAL9";
import RMFINAL10 from "./pages/RMFINAL10";
import SP from "./pages/SP";
import SPFINAL1 from "./pages/SPFINAL1";
import SPFINAL2 from "./pages/SPFINAL2";
import SPFINAL3 from "./pages/SPFINAL3";
import SPFINAL4 from "./pages/SPFINAL4";
import SPFINAL5 from "./pages/SPFINAL5";
import SPFINAL6 from "./pages/SPFINAL6";
import SPFINAL7 from "./pages/SPFINAL7";
import SPFINAL8 from "./pages/SPFINAL8";
import SPFINAL9 from "./pages/SPFINAL9";
import SPFINAL10 from "./pages/SPFINAL10";
import SPFINAL11 from "./pages/SPFINAL11";
import SPFINAL12 from "./pages/SPFINAL12";
import SPFINAL13 from "./pages/SPFINAL13";
import SPFINAL14 from "./pages/SPFINAL14";
import SPFINAL15 from "./pages/SPFINAL15";
import SP1 from "./pages/SP1";
import SP2 from "./pages/SP2";
import SP3 from "./pages/SP3";
import SP4 from "./pages/SP4";
import SP5 from "./pages/SP5";
import SP6 from "./pages/SP6";
import SP7 from "./pages/SP7";
import SP8 from "./pages/SP8";
import SP9 from "./pages/SP9";
import SP10 from "./pages/SP10";
import SP11 from "./pages/SP11";
import SP12 from "./pages/SP12";
import SP13 from "./pages/SP13";
import SP14 from "./pages/SP14";
import SP15 from "./pages/SP15";
import IndustryStorePurchased from "./pages/IndustryStorePurchased";
import IndustryStorePurchased1 from "./pages/IndustryStorePurchased1";
import IndustryStorePurchased2 from "./pages/IndustryStorePurchased2";
import IndustryStorePurchased3 from "./pages/IndustryStorePurchased3";
import IndustryStorePurchased4 from "./pages/IndustryStorePurchased4";
import IndustryStorePurchased5 from "./pages/IndustryStorePurchased5";
import IndustryStorePurchased6 from "./pages/IndustryStorePurchased6";
import IndustryStorePurchased7 from "./pages/IndustryStorePurchased7";
import IndustryStorePurchased8 from "./pages/IndustryStorePurchased8";
import IndustryStorePurchased9 from "./pages/IndustryStorePurchased9";
import IndustryStorePurchased10 from "./pages/IndustryStorePurchased10";
import IndustryStorePurchasedFinal1 from "./pages/IndustryStorePurchasedFinal1";
import IndustryStorePurchasedFinal2 from "./pages/IndustryStorePurchasedFinal2";
import IndustryStorePurchasedFinal3 from "./pages/IndustryStorePurchasedFinal3";
import IndustryStorePurchasedFinal4 from "./pages/IndustryStorePurchasedFinal4";
import IndustryStorePurchasedFinal5 from "./pages/IndustryStorePurchasedFinal5";
import IndustryStorePurchasedFinal6 from "./pages/IndustryStorePurchasedFinal6";
import IndustryStorePurchasedFinal7 from "./pages/IndustryStorePurchasedFinal7";
import IndustryStorePurchasedFinal8 from "./pages/IndustryStorePurchasedFinal8";
import IndustryStorePurchasedFinal9 from "./pages/IndustryStorePurchasedFinal9";
import IndustryStorePurchasedFinal10 from "./pages/IndustryStorePurchasedFinal10";
import OD from "./pages/OD";
import OD1 from "./pages/OD1";
import OD2 from "./pages/OD2";
import OD3 from "./pages/OD3";
import OD4 from "./pages/OD4";
import OD5 from "./pages/OD5";
import OD6 from "./pages/OD6";
import OD7 from "./pages/OD7";
import OD8 from "./pages/OD8";
import OD9 from "./pages/OD9";
import OD10 from "./pages/OD10";
import OD11 from "./pages/OD11";
import OD12 from "./pages/OD12";
import OD13 from "./pages/OD13";
import OD14 from "./pages/OD14";
import OD15 from "./pages/OD15";
import OD16 from "./pages/OD16";
import OD17 from "./pages/OD17";
import OD18 from "./pages/OD18";
import OD19 from "./pages/OD19";
import ODFINAL1 from "./pages/ODFINAL1";
import ODFINAL2 from "./pages/ODFINAL2";
import ODFINAL3 from "./pages/ODFINAL3";
import ODFINAL4 from "./pages/ODFINAL4";
import ODFINAL5 from "./pages/ODFINAL5";
import ODFINAL6 from "./pages/ODFINAL6";
import ODFINAL7 from "./pages/ODFINAL7";
import ODFINAL8 from "./pages/ODFINAL8";
import ODFINAL9 from "./pages/ODFINAL9";
import ODFINAL10 from "./pages/ODFINAL10";
import ODFINAL11 from "./pages/ODFINAL11";
import ODFINAL12 from "./pages/ODFINAL12";
import ODFINAL13 from "./pages/ODFINAL13";
import ODFINAL14 from "./pages/ODFINAL14";
import ODFINAL15 from "./pages/ODFINAL15";
import ODFINAL16 from "./pages/ODFINAL16";
import ODFINAL17 from "./pages/ODFINAL17";
import ODFINAL18 from "./pages/ODFINAL18";
import ODFINAL19 from "./pages/ODFINAL19";
import IndustryPrimeHome from "./pages/IndustryPrimeHome";
import IndustryStore from "./pages/IndustryStore";
import IndustryStore1 from "./pages/IndustryStore1";
import IndustryStore2 from "./pages/IndustryStore2";
import IndustryStore3 from "./pages/IndustryStore3";
import IndustryStore5 from "./pages/IndustryStore5";
import IndustryStore11 from "./pages/IndustryStore11";
import IndustryStore15 from "./pages/IndustryStore15";
import IndustryStore16 from "./pages/IndustryStore16";
import IndustryStore7 from "./pages/IndustryStore7";
import IndustryStore8 from "./pages/IndustryStore8";
import IndustryStore18 from "./pages/IndustryStore18";
import IndustryStore19 from "./pages/IndustryStore19";
import IndustryStore21 from "./pages/IndustryStore21";
import IndustryStore22 from "./pages/IndustryStore22";
import IndustryStore9 from "./pages/IndustryStore9";
import IndustryStore10 from "./pages/IndustryStore10";
import IndustryStoreFinal1 from "./pages/IndustryStoreFinal1";
import IndustryStoreFinal2 from "./pages/IndustryStoreFinal2";
import IndustryStoreFinal3 from "./pages/IndustryStoreFinal3";
import IndustryStoreFinal11 from "./pages/IndustryStoreFinal11";
import IndustryStoreFinal15 from "./pages/IndustryStoreFinal15";
import IndustryStoreFinal16 from "./pages/IndustryStoreFinal16";
import IndustryStoreFinal7 from "./pages/IndustryStoreFinal7";
import IndustryStoreFinal5 from "./pages/IndustryStoreFinal5";
import IndustryStoreFinal8 from "./pages/IndustryStoreFinal8";
import IndustryStoreFinal9 from "./pages/IndustryStoreFinal9";
import IndustryStoreFinal10 from "./pages/IndustryStoreFinal10";
import IndustryStoreFinal18 from "./pages/IndustryStoreFinal18";
import IndustryStoreFinal19 from "./pages/IndustryStoreFinal19";
import IndustryStoreFinal21 from "./pages/IndustryStoreFinal21";
import IndustryStoreFinal22 from "./pages/IndustryStoreFinal22";
import SapHome from "./pages/SapHome";
/* 🔐 AUTH CHECK */
const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};

/* 🔒 PROTECTED ROUTE */
const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>

        {/* 🔹 ENTRY POINT */}
        <Route
          path="/"
          element={
            isAuthenticated()
              ? <Navigate to="/login" replace />
              : <Navigate to="/main" replace />
          }
        />

        {/* 🔹 LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* 🔹 MAIN HOME */}
        <Route
          path="/main"
          element={
            <ProtectedRoute>
              <MainHome />
            </ProtectedRoute>
          }
        />

        {/* 🔹 LIGHTHOUSE HOME */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tallyhome"
          element={
            <ProtectedRoute>
              <TallyHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saphome"
          element={
            <ProtectedRoute>
              <SapHome />
            </ProtectedRoute>
          }
        />

        {/* 🔹 INDUSTRY PRIME */}
        <Route
          path="/IndustryPrimeHome"
          element={
            <ProtectedRoute>
              <IndustryPrimeHome />
            </ProtectedRoute>
          }
        />
        <Route
  path="/companies"
  element={
    <ProtectedRoute>
      <CompanyList />
    </ProtectedRoute>
  }
/>
<Route
  path="/store/annexure-3/view"
  element={<ProtectedRoute><Annexure3View /></ProtectedRoute>}
/>

<Route
  path="/store/annexure-3/final/a"
  element={<ProtectedRoute><Annexure3FinalA /></ProtectedRoute>}
/>

<Route
  path="/store/annexure-3/final/b"
  element={<ProtectedRoute><Annexure3FinalB /></ProtectedRoute>}
/>

<Route
  path="/store/annexure-3/final/c"
  element={<ProtectedRoute><Annexure3FinalC /></ProtectedRoute>}
/>
<Route
  path="/store/annexure-2"
  element={
    <ProtectedRoute>
      <Annexure2 />
    </ProtectedRoute>
  }
/>

<Route
  path="/store/annexure-3"
  element={
    <ProtectedRoute>
      <Annexure3 />
    </ProtectedRoute>
  }
/>
<Route
  path="/store/annexure-3/final"
  element={
    <ProtectedRoute>
      <PurchaseOrder />
    </ProtectedRoute>
  }
/>


<Route path="/store/indent-report" element={<ProtectedRoute><IndentReport /></ProtectedRoute>} />

<Route path="/store/indent-report/downloads" element={<ProtectedRoute><IndentReportView /></ProtectedRoute>} />

<Route path="/store/indent-report/annexure-1" element={<ProtectedRoute><IndentReport1 /></ProtectedRoute>} />
<Route path="/store/indent-report/annexure-2" element={<ProtectedRoute><IndentReport2 /></ProtectedRoute>} />
<Route path="/store/indent-report/annexure-3" element={<ProtectedRoute><IndentReport3 /></ProtectedRoute>} />
<Route path="/store/indent-report/annexure-4" element={<ProtectedRoute><IndentReport4 /></ProtectedRoute>} />

<Route path="/store/issue-report" element={<ProtectedRoute><IssueSheet /></ProtectedRoute>} />

<Route path="/store/issue-report/downloads" element={<ProtectedRoute><IssueReportView /></ProtectedRoute>} />

<Route path="/store/issue-report/annexure-1" element={<ProtectedRoute><IssueReport1 /></ProtectedRoute>} />
<Route path="/store/issue-report/annexure-2" element={<ProtectedRoute><IssueReport2 /></ProtectedRoute>} />
<Route path="/store/issue-report/annexure-3" element={<ProtectedRoute><IssueReport3 /></ProtectedRoute>} />
<Route path="/store/issue-report/annexure-4" element={<ProtectedRoute><IssueReport4 /></ProtectedRoute>} />

<Route path="/store/issue-division/downloads" element={<ProtectedRoute><IssueDivisionView /></ProtectedRoute>} />

<Route path="/store/issue-division/annexure-1" element={<ProtectedRoute><IssueDivision1 /></ProtectedRoute>} />
<Route path="/store/issue-division/annexure-2" element={<ProtectedRoute><IssueDivision2 /></ProtectedRoute>} />
<Route path="/store/issue-division/annexure-3" element={<ProtectedRoute><IssueDivision3 /></ProtectedRoute>} />
<Route path="/store/issue-division/annexure-4" element={<ProtectedRoute><IssueDivision4 /></ProtectedRoute>} />

<Route
  path="/store/annexure-3/final"
  element={
    <ProtectedRoute>
      <Annexure3Final />
    </ProtectedRoute>
  }
/>

     {/* 🔹 OLD HOME (LIGHTHOUSE FLOW) */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* 🔹 STORE */}
        <Route
          path="/store"
          element={
            <ProtectedRoute>
              <Store />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Marketing"
          element={
            <ProtectedRoute>
              <Marketing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD"
          element={
            <ProtectedRoute>
              <OD />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-1"
          element={
            <ProtectedRoute>
              <OD1 />
            </ProtectedRoute>
          }
        /><Route
          path="/OD/OD-2"
          element={
            <ProtectedRoute>
              <OD2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-3"
          element={
            <ProtectedRoute>
              <OD3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-4"
          element={
            <ProtectedRoute>
              <OD4/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-5"
          element={
            <ProtectedRoute>
              <OD5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-6"
          element={
            <ProtectedRoute>
              <OD6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-7"
          element={
            <ProtectedRoute>
              <OD7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-8"
          element={
            <ProtectedRoute>
              <OD8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-7"
          element={
            <ProtectedRoute>
              <OD7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-8"
          element={
            <ProtectedRoute>
              <OD8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-9"
          element={
            <ProtectedRoute>
              <OD9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-10"
          element={
            <ProtectedRoute>
              <OD10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-11"
          element={
            <ProtectedRoute>
              <OD11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-12"
          element={
            <ProtectedRoute>
              <OD12 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-13"
          element={
            <ProtectedRoute>
              <OD13 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-14"
          element={
            <ProtectedRoute>
              <OD14 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-15"
          element={
            <ProtectedRoute>
              <OD15 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-16"
          element={
            <ProtectedRoute>
              <OD16 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-17"
          element={
            <ProtectedRoute>
              <OD17 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-18"
          element={
            <ProtectedRoute>
              <OD18 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-19"
          element={
            <ProtectedRoute>
              <OD19 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/OD/OD-1/final"
          element={
            <ProtectedRoute>
              <ODFINAL1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-2/final"
          element={
            <ProtectedRoute>
              <ODFINAL2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-3/final"
          element={
            <ProtectedRoute>
              <ODFINAL3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-4/final"
          element={
            <ProtectedRoute>
              <ODFINAL4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-5/final"
          element={
            <ProtectedRoute>
              <ODFINAL5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-6/final"
          element={
            <ProtectedRoute>
              <ODFINAL6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-7/final"
          element={
            <ProtectedRoute>
              <ODFINAL7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-8/final"
          element={
            <ProtectedRoute>
              <ODFINAL8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-9/final"
          element={
            <ProtectedRoute>
              <ODFINAL9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-10/final"
          element={
            <ProtectedRoute>
              <ODFINAL10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-11/final"
          element={
            <ProtectedRoute>
              <ODFINAL11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-12/final"
          element={
            <ProtectedRoute>
              <ODFINAL12 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-13/final"
          element={
            <ProtectedRoute>
              <ODFINAL13 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-14/final"
          element={
            <ProtectedRoute>
              <ODFINAL14 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-15/final"
          element={
            <ProtectedRoute>
              <ODFINAL15 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-16/final"
          element={
            <ProtectedRoute>
              <ODFINAL16 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-17/final"
          element={
            <ProtectedRoute>
              <ODFINAL17 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-18/final"
          element={
            <ProtectedRoute>
              <ODFINAL18 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/OD/OD-19/final"
          element={
            <ProtectedRoute>
              <ODFINAL19 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased1"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased2"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased3"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased4"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased5"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased6"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased7"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased8"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased9"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStorepurchased10"
          element={
            <ProtectedRoute>
              <IndustryStorePurchased10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP1-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP2-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP3-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP4-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP5-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP6-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP7-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP8-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP9-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ISP10-final"
          element={
            <ProtectedRoute>
              <IndustryStorePurchasedFinal10 />
            </ProtectedRoute>
          }
        />

         <Route
          path="/SP"
          element={
            <ProtectedRoute>
              <SP />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-1"
          element={
            <ProtectedRoute>
              <SP1 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/SP/SP-2"
          element={
            <ProtectedRoute>
              <SP2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-3"
          element={
            <ProtectedRoute>
              <SP3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-4"
          element={
            <ProtectedRoute>
              <SP4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-5"
          element={
            <ProtectedRoute>
              <SP5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-6"
          element={
            <ProtectedRoute>
              <SP6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-7"
          element={
            <ProtectedRoute>
              <SP7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-8"
          element={
            <ProtectedRoute>
              <SP8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-9"
          element={
            <ProtectedRoute>
              <SP9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-10"
          element={
            <ProtectedRoute>
              <SP10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-11"
          element={
            <ProtectedRoute>
              <SP11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-12"
          element={
            <ProtectedRoute>
              <SP12 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-13"
          element={
            <ProtectedRoute>
              <SP13 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-14"
          element={
            <ProtectedRoute>
              <SP14 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-15"
          element={
            <ProtectedRoute>
              <SP15 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/SP/SP-1/final"
          element={
            <ProtectedRoute>
              <SPFINAL1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-2/final"
          element={
            <ProtectedRoute>
              <SPFINAL2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-3/final"
          element={
            <ProtectedRoute>
              <SPFINAL3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-4/final"
          element={
            <ProtectedRoute>
              <SPFINAL4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-5/final"
          element={
            <ProtectedRoute>
              <SPFINAL5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-6/final"
          element={
            <ProtectedRoute>
              <SPFINAL6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-7/final"
          element={
            <ProtectedRoute>
              <SPFINAL7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-8/final"
          element={
            <ProtectedRoute>
              <SPFINAL8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-9/final"
          element={
            <ProtectedRoute>
              <SPFINAL9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-10/final"
          element={
            <ProtectedRoute>
              <SPFINAL10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-11/final"
          element={
            <ProtectedRoute>
              <SPFINAL11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-12/final"
          element={
            <ProtectedRoute>
              <SPFINAL12 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-13/final"
          element={
            <ProtectedRoute>
              <SPFINAL13 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-14/final"
          element={
            <ProtectedRoute>
              <SPFINAL14 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/SP/SP-15/final"
          element={
            <ProtectedRoute>
              <SPFINAL15 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP"
          element={
            <ProtectedRoute>
              <AP />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-1"
          element={
            <ProtectedRoute>
              <AP1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-2"
          element={
            <ProtectedRoute>
              <AP2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-3"
          element={
            <ProtectedRoute>
              <AP3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-4"
          element={
            <ProtectedRoute>
              <AP4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-5"
          element={
            <ProtectedRoute>
              <AP5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-6"
          element={
            <ProtectedRoute>
              <AP6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-7"
          element={
            <ProtectedRoute>
              <AP7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-8"
          element={
            <ProtectedRoute>
              <AP8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-9"
          element={
            <ProtectedRoute>
              <AP9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-10"
          element={
            <ProtectedRoute>
              <AP10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AP/AP-11"
          element={
            <ProtectedRoute>
              <AP11 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/AP/AP-1/final"
          element={
            <ProtectedRoute>
              <APFINAL1 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-2/final"
          element={
            <ProtectedRoute>
              <APFINAL2 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-3/final"
          element={
            <ProtectedRoute>
              <APFINAL3 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-4/final"
          element={
            <ProtectedRoute>
              <APFINAL4 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-5/final"
          element={
            <ProtectedRoute>
              <APFINAL5 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-6/final"
          element={
            <ProtectedRoute>
              <APFINAL6 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-7/final"
          element={
            <ProtectedRoute>
              <APFINAL7 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-8/final"
          element={
            <ProtectedRoute>
              <APFINAL8 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-9/final"
          element={
            <ProtectedRoute>
              <APFINAL9 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-10/final"
          element={
            <ProtectedRoute>
              <APFINAL10 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/AP/AP-11/final"
          element={
            <ProtectedRoute>
              <APFINAL11 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/SP"
          element={
            <ProtectedRoute>
              <SP />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB"
          element={
            <ProtectedRoute>
              <WB />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-1"
          element={
            <ProtectedRoute>
              <WB1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-2"
          element={
            <ProtectedRoute>
              <WB2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-3"
          element={
            <ProtectedRoute>
              <WB3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-4"
          element={
            <ProtectedRoute>
              <WB4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-5"
          element={
            <ProtectedRoute>
              <WB5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-6"
          element={
            <ProtectedRoute>
              <WB6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-7"
          element={
            <ProtectedRoute>
              <WB7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-8"
          element={
            <ProtectedRoute>
              <WB8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-9"
          element={
            <ProtectedRoute>
              <WB9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-10"
          element={
            <ProtectedRoute>
              <WB10 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-11"
          element={
            <ProtectedRoute>
              <WB11 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-12"
          element={
            <ProtectedRoute>
              <WB12 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-13"
          element={
            <ProtectedRoute>
              <WB13 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-14"
          element={
            <ProtectedRoute>
              <WB14 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-15"
          element={
            <ProtectedRoute>
              <WB15 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-16"
          element={
            <ProtectedRoute>
              <WB16 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-17"
          element={
            <ProtectedRoute>
              <WB17 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-18"
          element={
            <ProtectedRoute>
              <WB18 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-19"
          element={
            <ProtectedRoute>
              <WB19 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-1/final"
          element={
            <ProtectedRoute>
              <WBFINAL1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-2/final"
          element={
            <ProtectedRoute>
              <WBFINAL2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-3/final"
          element={
            <ProtectedRoute>
              <WBFINAL3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-4/final"
          element={
            <ProtectedRoute>
              <WBFINAL4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-5/final"
          element={
            <ProtectedRoute>
              <WBFINAL5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-6/final"
          element={
            <ProtectedRoute>
              <WBFINAL6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-7/final"
          element={
            <ProtectedRoute>
              <WBFINAL7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-8/final"
          element={
            <ProtectedRoute>
              <WBFINAL8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-9/final"
          element={
            <ProtectedRoute>
              <WBFINAL9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WB/WB-10/final"
          element={
            <ProtectedRoute>
              <WBFINAL10 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-11/final"
          element={
            <ProtectedRoute>
              <WBFINAL11 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-12/final"
          element={
            <ProtectedRoute>
              <WBFINAL12 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-13/final"
          element={
            <ProtectedRoute>
              <WBFINAL13 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-14/final"
          element={
            <ProtectedRoute>
              <WBFINAL14 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-15/final"
          element={
            <ProtectedRoute>
              <WBFINAL15 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-16/final"
          element={
            <ProtectedRoute>
              <WBFINAL16 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-17/final"
          element={
            <ProtectedRoute>
              <WBFINAL17 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-18/final"
          element={
            <ProtectedRoute>
              <WBFINAL18 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/WB/WB-19/final"
          element={
            <ProtectedRoute>
              <WBFINAL19 />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/RM"
          element={
            <ProtectedRoute>
              <RM />
            </ProtectedRoute>
          }
        />
        <Route
          path="/RM/RM-1"
          element={
            <ProtectedRoute>
              <RM1 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-2"
          element={
            <ProtectedRoute>
              <RM2 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-3"
          element={
            <ProtectedRoute>
              <RM3 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-4"
          element={
            <ProtectedRoute>
              <RM4 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-5"
          element={
            <ProtectedRoute>
              <RM5 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-6"
          element={
            <ProtectedRoute>
              <RM6 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-7"
          element={
            <ProtectedRoute>
              <RM7 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-8"
          element={
            <ProtectedRoute>
              <RM8 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-9"
          element={
            <ProtectedRoute>
              <RM9 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/RM/RM-10"
          element={
            <ProtectedRoute>
              <RM10 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/RM/RM-1/final"
          element={
            <ProtectedRoute>
              <RMFINAL1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/RM/RM-2/final"
          element={
            <ProtectedRoute>
              <RMFINAL2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/RM/RM-3/final"
          element={
            <ProtectedRoute>
              <RMFINAL3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/RM/RM-4/final"
          element={
            <ProtectedRoute>
              <RMFINAL4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/RM/RM-5/final"
          element={
            <ProtectedRoute>
              <RMFINAL5 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/RM/RM-6/final"
          element={
            <ProtectedRoute>
              <RMFINAL6 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/RM/RM-7/final"
          element={
            <ProtectedRoute>
              <RMFINAL7 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/RM/RM-8/final"
          element={
            <ProtectedRoute>
              <RMFINAL8 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/RM/RM-9/final"
          element={
            <ProtectedRoute>
              <RMFINAL9 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/RM/RM-10/final"
          element={
            <ProtectedRoute>
              <RMFINAL10 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/IndustryStore"
          element={
            <ProtectedRoute>
              <IndustryStore />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore1"
          element={
            <ProtectedRoute>
              <IndustryStore1 />
            </ProtectedRoute>
          }
        />
          <Route
          path="/IndustryStore2"
          element={
            <ProtectedRoute>
              <IndustryStore2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore3"
          element={
            <ProtectedRoute>
              <IndustryStore3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore5"
          element={
            <ProtectedRoute>
              <IndustryStore5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore11"
          element={
            <ProtectedRoute>
              <IndustryStore11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore15"
          element={
            <ProtectedRoute>
              <IndustryStore15 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore16"
          element={
            <ProtectedRoute>
              <IndustryStore16 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore7"
          element={
            <ProtectedRoute>
              <IndustryStore7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore8"
          element={
            <ProtectedRoute>
              <IndustryStore8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore9"
          element={
            <ProtectedRoute>
              <IndustryStore9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore10"
          element={
            <ProtectedRoute>
              <IndustryStore10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore18"
          element={
            <ProtectedRoute>
              <IndustryStore18 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore19"
          element={
            <ProtectedRoute>
              <IndustryStore19 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore21"
          element={
            <ProtectedRoute>
              <IndustryStore21 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStore22"
          element={
            <ProtectedRoute>
              <IndustryStore22 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal1"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal2"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal3"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal3 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/IndustryStoreFinal5"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal11"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal15"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal15 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal16"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal16 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal7"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal8"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal9"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal10"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal18"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal18 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal19"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal19 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal21"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal21 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/IndustryStoreFinal22"
          element={
            <ProtectedRoute>
              <IndustryStoreFinal22 />
            </ProtectedRoute>
          }
        />
<Route
  path="/store/issue-division/final"
  element={
    <ProtectedRoute>
      <IssueDivisionFinal />
    </ProtectedRoute>
  }
/>
        {/* 🔹 ANNEXURE 1 RAW DATA */}
        <Route
          path="/store/annexure-1"
          element={
            <ProtectedRoute>
              <Annexure1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Marketing/Marketing-1"
          element={
            <ProtectedRoute>
              <Marketing1 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-2"
          element={
            <ProtectedRoute>
              <Marketing2 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-3"
          element={
            <ProtectedRoute>
              <Marketing3 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-4"
          element={
            <ProtectedRoute>
              <Marketing4 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-5"
          element={
            <ProtectedRoute>
              <Marketing5 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-6"
          element={
            <ProtectedRoute>
              <Marketing6 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-7"
          element={
            <ProtectedRoute>
              <Marketing7 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-8"
          element={
            <ProtectedRoute>
              <Marketing8 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-9"
          element={
            <ProtectedRoute>
              <Marketing9 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-10"
          element={
            <ProtectedRoute>
              <Marketing10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-1"
          element={
            <ProtectedRoute>
              <StoreAnnexure1 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-2"
          element={
            <ProtectedRoute>
              <StoreAnnexure2 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-3"
          element={
            <ProtectedRoute>
              <StoreAnnexure3 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-4"
          element={
            <ProtectedRoute>
              <StoreAnnexure4 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-5"
          element={
            <ProtectedRoute>
              <StoreAnnexure5 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-6"
          element={
            <ProtectedRoute>
              <StoreAnnexure6 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-7"
          element={
            <ProtectedRoute>
              <StoreAnnexure7 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-8"
          element={
            <ProtectedRoute>
              <StoreAnnexure8 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-9"
          element={
            <ProtectedRoute>
              <StoreAnnexure9 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-10"
          element={
            <ProtectedRoute>
              <StoreAnnexure10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-11"
          element={
            <ProtectedRoute>
              <StoreAnnexure11 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-12"
          element={
            <ProtectedRoute>
              <StoreAnnexure12 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-13"
          element={
            <ProtectedRoute>
              <StoreAnnexure13 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-14"
          element={
            <ProtectedRoute>
              <StoreAnnexure14 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-15"
          element={
            <ProtectedRoute>
              <StoreAnnexure15 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-16"
          element={
            <ProtectedRoute>
              <StoreAnnexure16 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-17"
          element={
            <ProtectedRoute>
              <StoreAnnexure17 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-18"
          element={
            <ProtectedRoute>
              <StoreAnnexure18 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-19"
          element={
            <ProtectedRoute>
              <StoreAnnexure19 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-20"
          element={
            <ProtectedRoute>
              <StoreAnnexure20 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-21"
          element={
            <ProtectedRoute>
              <StoreAnnexure21 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store_annexure-22"
          element={
            <ProtectedRoute>
              <StoreAnnexure22 />
            </ProtectedRoute>
          }
        />

        {/* 🔹 ANNEXURE DOWNLOAD HUB */}
        <Route
          path="/store/annexures/downloads"
          element={
            <ProtectedRoute>
              <AnnexureDownloads />
            </ProtectedRoute>
          }
        />

        {/* 🔹 FINAL DATA PAGES */}
        <Route
          path="/store/annexure-1/final"
          element={
            <ProtectedRoute>
              <FinalData />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Marketing/Marketing-1/final"
          element={
            <ProtectedRoute>
              <MarketingFinal1 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-2/final"
          element={
            <ProtectedRoute>
              <MarketingFinal2 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-3/final"
          element={
            <ProtectedRoute>
              <MarketingFinal3 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-4/final"
          element={
            <ProtectedRoute>
              <MarketingFinal4 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-5/final"
          element={
            <ProtectedRoute>
              <MarketingFinal5 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-6/final"
          element={
            <ProtectedRoute>
              <MarketingFinal6 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-7/final"
          element={
            <ProtectedRoute>
              <MarketingFinal7 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-8/final"
          element={
            <ProtectedRoute>
              <MarketingFinal8 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-9/final"
          element={
            <ProtectedRoute>
              <MarketingFinal9 />
            </ProtectedRoute>
          }
        />
         <Route
          path="/Marketing/Marketing-10/final"
          element={
            <ProtectedRoute>
              <MarketingFinal10 />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-1/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure1Final />
            </ProtectedRoute>
          }
        />
         <Route
          path="/store/store-2/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure2Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-3/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure3Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-4/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure4Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-5/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure5Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-6/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure6Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-7/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure7Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-8/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure8Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-9/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure9Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-10/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure10Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-11/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure11Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-12/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure12Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-13/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure13Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-14/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure14Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-15/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure15Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-16/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure16Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-17/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure17Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-19/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure19Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-20/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure20Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-21/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure21Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-22/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure22Final />
            </ProtectedRoute>
          }
        />

         <Route
          path="/store/store-18/final"
          element={
            <ProtectedRoute>
              <StoreAnnexure18Final />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/store-annexure-1/final"
          element={
            <ProtectedRoute>
              <S1AFINAL1 />
            </ProtectedRoute>
          }
        />

        <Route
          path="/store/annexure-3/final"
          element={
            <ProtectedRoute>
              <Annexure3Final />
            </ProtectedRoute>
          }
        />
        <Route
  path="/store/annexure-4/final"
  element={
    <ProtectedRoute>
      <Annexure4Final />
    </ProtectedRoute>
  }
/>
 <Route
  path="/store/annexure-5/final"
  element={
    <ProtectedRoute>
      <Annexure5Final />
    </ProtectedRoute>
  }
/>
<Route
  path="/store/annexure-6/final"
  element={
    <ProtectedRoute>
      <Annexure6Final />
    </ProtectedRoute>
  }
/>
<Route
  path="/store/annexure-7/final"
  element={
    <ProtectedRoute>
      <Annexure7Final />
    </ProtectedRoute>
  }
/>
<Route
  path="/store/annexure-8/final"
  element={
    <ProtectedRoute>
      <Annexure8Final />
    </ProtectedRoute>
  }
/>
        {/* 🔹 FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;
