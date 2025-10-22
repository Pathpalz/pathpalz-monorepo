import { PureComponent, useState } from "react";
import "./CustomerOnBoarding.css";
import moment from 'moment';
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Icon } from "@iconify/react";
import { useAppDispatch } from "@/store/hook";

interface CustomerOnBoardingProps {
  data: { name: string; user: number; business: number; amt: number; }[];

  chartTitle: string;
  newUsersLabel?: string;
  returningUsersLabel?: string;
  timePeriodOptions?: string[];
  selectedTimePeriod?: string;
  PeriodChangeCallBack?: (param: string) => void;
}
type StateType = {
  selectedTimePeriod: string;
  timePeriodOptions: string[];
};

export default class CustomerOnBoarding extends PureComponent<CustomerOnBoardingProps, StateType> {


  static defaultProps = {

    chartTitle: "Customer Onboarding",
    newUsersLabel: "New Users",
    returningUsersLabel: "Returning Users",
    timePeriodOptions: ["This year", "Last Year"],

    // selectedTimePeriod: "This Year",
  };
  constructor(props: CustomerOnBoardingProps) {
    super(props);

    const currentYear = moment().year();
    const previousYear = moment().subtract(1, 'year').year();

    this.state = {
      selectedTimePeriod: currentYear.toString(),
      timePeriodOptions: [currentYear.toString(), previousYear.toString()],
    };
  }
  handleTimePeriodChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    this.setState({ selectedTimePeriod: event.target.value });
    if (this.props.PeriodChangeCallBack) this.props.PeriodChangeCallBack(event.target.value);
  };


  render() {
    const {
      data,
      chartTitle,
      newUsersLabel,
      returningUsersLabel,
      PeriodChangeCallBack,
    }: CustomerOnBoardingProps = this.props;
    const { selectedTimePeriod } = this.state;
    const currentYear = moment().year();
    const prevousYear = moment().subtract(1, 'year').year();
    const timePeriodOptions = [currentYear, prevousYear];
    // const [selectedTimePeriod, setSelectedTimePeriod] = useState("");

    return (
      <div className="onboarding_chart-container">
        <div className="onboarding_chart-top">
          <div className="onboarding_chart-left">{chartTitle}</div>
          <div className="onboarding_chart-right">
            <div className="onboarding_chart-right--content">
              <div className="onboarding_chart-left--dot onboarding_chart-left--dot-blue"></div>
              <div>{newUsersLabel}</div>
            </div>
            <div className="onboarding_chart-right--content">
              <div className="onboarding_chart-left--dot onboarding_chart-left--dot-purple"></div>
              <div>{returningUsersLabel}</div>
            </div>
            {selectedTimePeriod && timePeriodOptions && (
              <div className="select-container">
                <Icon
                  icon="mdi:calendar"
                  className="select-icon"
                />
                <select
                  className="select-with-icon"
                  value={selectedTimePeriod}
                  onChange={this.handleTimePeriodChange}
                >
                  {timePeriodOptions?.map((option, index) => (
                    <option
                      key={index}
                      value={option}
                    >
                      {option}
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
          <BarChart
            width={500}
            height={300}
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="business"
              fill="#225684"
              activeBar={
                <Rectangle
                  fill="pink"
                  stroke="blue"
                  rx="10"
                  ry="10"
                />
              }
            />
            <Bar
              dataKey="user"
              fill="#e5d0fc"
              activeBar={
                <Rectangle
                  fill="gold"
                  rx="10"
                  ry="10"
                  stroke="purple"
                />
              }
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}
