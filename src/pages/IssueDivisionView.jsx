import { useNavigate } from "react-router-dom";

const IssueDivisionView = () => {
  const navigate = useNavigate();

  return (
    <div className="store-wrapper">

      <div className="store-card" onClick={() => navigate("/store/issue-division/annexure-1")}>
        <h3>April to June</h3>
        <p>issue Summary</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/issue-division/annexure-2")}>
        <h3>July to September</h3>
        <p>issue Wise Indent</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/issue-division/annexure-3")}>
        <h3>October to December</h3>
        <p>Department Wise</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/issue-division/annexure-4")}>
        <h3>January to March</h3>
        <p>Final issue Analysis</p>
      </div>

    </div>
  );
};

export default IssueDivisionView;
