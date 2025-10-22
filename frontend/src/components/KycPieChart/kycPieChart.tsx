import { PureComponent } from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import "./kycPieChart.css";
import Indicator from "@/components/Indicator/Indicator";

interface KycPieChartType {
  data01: { name: string, value: number, fill: string; }[];
  data02: { name: string, value: number, fill: string; }[];
  chartTitle: string;
  verifiedUsersLabel?: string;
  unverifiedUsersLabel?: string;
  verifiedBusinessesLabel: string;
  unverifiedBusinessesLabel: string;
  verifiedColor: string;
  unverifiedColor: string;
}

// Default Props to make the component reusable
export default class KycPieChart extends PureComponent<KycPieChartType> {
  static defaultProps = {
    data01: [
      { name: "Group B", value: 300, fill: "#29c763" },
      { name: "Group A", value: 400, fill: "#B04F50" },
    ],
    data02: [
      { name: "Group B", value: 300, fill: "#29C763" },
      { name: "Group A", value: 400, fill: "#FB1416" },
    ],
    chartTitle: "KYC Rate",
    verifiedUsersLabel: "Verified users",
    unverifiedUsersLabel: "Unverified users",
    verifiedBusinessesLabel: "Verified Businesses",
    unverifiedBusinessesLabel: "Unverified Businesses",
  };

  render() {
    const {
      data01,
      data02,
      chartTitle,
      verifiedUsersLabel,
      unverifiedUsersLabel,
      verifiedBusinessesLabel,
      unverifiedBusinessesLabel,
      verifiedColor,
      unverifiedColor,
    }: KycPieChartType = this.props;

    const data03 = [
      { name: "Group B", value: 300, fill: "#29c763" },
      { name: "Group A", value: 400, fill: "#B04F50" },
    ];

    return (
      <div className="kycPie__container">
        <div className="kycPie__header">
          <div className="kycPie__heading">{chartTitle}</div>
          <div className="kycPie__user-content">
            <div className="kycPie__verified-user">
              <div className="kycPie__user-indicator-block kycPie__user-indicator-block--green"></div>
              {verifiedUsersLabel}
            </div>
            <div className="kycPie__unverified-user">
              <div className="kycPie__user-indicator-block kycPie__user-indicator-block--red"></div>
              {unverifiedUsersLabel}
            </div>
          </div>
        </div>

        <div className="kycPie__charts">
          <div className="kycPie__chart-wrapper">
            {(data01.find((v) => v.value > 0)) ? <ResponsiveContainer
              width="50%"
              style={{ margin: "auto" }}
              height={200}
            >
              <PieChart>
                <Pie
                  dataKey="value"
                  isAnimationActive={false}
                  data={[data03, ...data01]}
                  cx="50%"
                  cy="50%"
                  innerRadius="40%"
                  outerRadius="80%"

                />

                <Tooltip />
              </PieChart>
            </ResponsiveContainer> : <div className="not-available">No bid won or lost</div>}
            {/* <ResponsiveContainer
              width="50%"
              style={{ margin: "auto" }}
              height={200}
            >
              <PieChart>
                <Pie
                  dataKey="value"
                  isAnimationActive={false}
                  data={data02}
                  cx="50%"
                  cy="50%"
                  innerRadius="40%"
                  outerRadius="80%"
                  label
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer> */}
          </div>
        </div>

        {/* <div className="kycPie__business-content">
          <Indicator
            verified_text={verifiedBusinessesLabel}
            unverified_text={unverifiedBusinessesLabel}
            verified_color={verifiedColor}
            unverified_color={unverifiedColor}
          />
        </div> */}
      </div>
    );
  }
}
