import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CompanyList from "./pages/CompanyList";

import Login from "./pages/Login";
import MainHome from "./pages/MainHome";
import Home from "./pages/Home";
import Store from "./pages/Store";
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
