import { useNavigate } from "react-router-dom";

const IndentReportView = () => {
  const navigate = useNavigate();

  return (
    <div className="store-wrapper">

      <div className="store-card" onClick={() => navigate("/store/indent-report/annexure-1")}>
        <h3>Annexure 1</h3>
        <p>Indent Summary</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/indent-report/annexure-2")}>
        <h3>Annexure 2</h3>
        <p>Item Wise Indent</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/indent-report/annexure-3")}>
        <h3>Annexure 3</h3>
        <p>Department Wise</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/indent-report/annexure-4")}>
        <h3>Annexure 4</h3>
        <p>Final Indent Analysis</p>
      </div>

    </div>
  );
};

export default IndentReportView;
