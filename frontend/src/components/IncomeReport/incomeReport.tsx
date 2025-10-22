import { PureComponent } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Icon } from "@iconify/react";

interface IncomeReportingType {
  data: { name: string, amt: number; }[];
  chartTitle: string;
  dropdownOptions?: { value: string; label: string; }[];
}
// Default Props for reusability
export default class IncomeReporting extends PureComponent<IncomeReportingType> {
  static defaultProps = {
    data: [
      { name: "Jan", amt: 0 },
      { name: "Feb", amt: 0 },
      { name: "Mar", amt: 0 },
      { name: "Apr", amt: 0 },
      { name: "May", amt: 0 },
      { name: "Jun", amt: 0 },
      { name: "Jul", amt: 0 },
      { name: "Aug", amt: 0 },
      { name: "Sep", amt: 0 },
      { name: "Oct", amt: 0 },
    ],
    chartTitle: "Income Report (In millions)",
    // dropdownOptions: [
    // 	{ value: "1", label: "This Year" },
    // 	{ value: "2", label: "Last Year" },
    // ],
  };


  render() {
    const { data, chartTitle, dropdownOptions }: IncomeReportingType =
      this.props;

    return (
      <div className="onboarding_chart-container">
        <div className="onboarding_chart-top">
          <div className="onboarding_chart-left">{chartTitle}</div>
          <div className="onboarding_chart-right">
            {dropdownOptions && (
              <div className="select-container">
                <Icon
                  icon="mdi:calendar"
                  className="select-icon"
                />
                <select className="select-with-icon">
                  {dropdownOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
        <ResponsiveContainer
          width="100%"
          height="80%"
        >
          <AreaChart
            width={500}
            height={400}
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area
              type="linear"
              dataKey="amt"
              stroke="#8884d8"
              fill="#8884d8"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }
}
