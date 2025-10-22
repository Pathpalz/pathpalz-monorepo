import CustomerOnBoarding from "@/components/CustomerOnBoarding/CustomerOnBoarding";
import IncomeReporting from "@/components/IncomeReport/incomeReport";
import KycPieChart from "@/components/KycPieChart/kycPieChart";
import OverviewSmallBox from "@/components/OverviewSmallBox/OverviewSmallBox";
import ProductVsStandard from "@/components/ProductTraffic/ProductTraffic";
import { Icon } from "@iconify/react/dist/iconify.js";
import "./overview.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useEffect, useState } from "react";
import { GetGeneralStatisticsAction, GetIncomeStatisticsAction, getYearlyOnboardStatisticsAction } from "@/store/slices/adminSlice/overview";

const initialData = [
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
  { name: "Nov", amt: 0 },
  { name: "Dec", amt: 0 },
];
const data2 = [
  { name: "Bidding", value: 1000 },
  { name: "E-commerce", value: 9000 },
  { name: "Escrow", value: 1000 },
  { name: "Gift Card", value: 5000 },
  { name: "Storefront", value: 8000 },
];
function AdminOverview() {
  const { generalStats, incomeStats, yearlyOnboardStats } = useAppSelector(app => app.adminOverview);
  const dispatch = useAppDispatch();
  const monthKeyMap: Record<string, string> = {
    Jan: "jan",
    Feb: "feb",
    Mar: "mar",
    Apr: "apr",
    May: "may",
    Jun: "jun",
    Jul: "jul",
    Aug: "aug",
    Sep: "sep",
    Oct: "oct",
    Nov: "nov",
    Dec: "dec",
  };
  const [yearlyOnbordStat, setYearlyOnbordStat] = useState([
    { name: "Jan", user: 0, business: 0, amt: 0 },
    { name: "Feb", user: 0, business: 0, amt: 0 },
    { name: "Mar", user: 0, business: 0, amt: 0 },
    { name: "Apr", user: 0, business: 0, amt: 0 },
    { name: "May", user: 0, business: 0, amt: 0 },
    { name: "Jun", user: 0, business: 0, amt: 0 },
    { name: "Jul", user: 0, business: 0, amt: 0 },
    { name: "Aug", user: 0, business: 0, amt: 0 },
    { name: "Sep", user: 0, business: 0, amt: 0 },
    { name: "Oct", user: 0, business: 0, amt: 0 },
    { name: "Nov", user: 0, business: 0, amt: 0 },
    { name: "Dec", user: 0, business: 0, amt: 0 },
  ]);
  const [generalData, setGeneralData] = useState([
    {
      key: "total_users",
      name: "Users",
      value: 0,
      icon: <Icon height={25} width={25} icon="solar:user-bold" />,
    },
    {
      key: "total_businesses",
      name: "Business",
      value: 0,
      icon: <Icon height={25} width={25} icon="tdesign:undertake-transaction-filled" />,
    },
    {
      key: "total_gift_cards_created",
      name: "Gift Card",
      value: 0,
      icon: <Icon height={25} width={25} icon="f7:giftcard-fill" />,
    },
    {
      key: "total_active_gift_cards_created",
      name: "Act. GC.",
      value: 0,
      icon: <Icon height={25} width={25} icon="f7:giftcard-fill" />,
    },
    {
      key: "purchasedGiftCardStats",
      name: "Purc. GC.",
      value: 0,
      icon: <Icon height={25} width={25} icon="f7:giftcard-fill" />,
    },
    {
      key: "total_transaction_count",
      name: "Trans. Count",
      value: 0,
      icon: <Icon height={25} width={25} icon="ic:baseline-business" />,
    },
    {
      key: "total_reversed_amount",
      name: "Rev. Trans.",
      value: 0,
      icon: <Icon height={25} width={25} icon="ic:baseline-business" />,
    },
    {
      key: "total_revenue",
      name: "Total Revn.",
      value: 0,
      icon: <Icon height={25} width={25} icon="ic:baseline-business" />,
    },
  ]);
  const [monthlyStats, setMonthlyStats] = useState(initialData);




  useEffect(() => {
    dispatch(GetGeneralStatisticsAction({}));
    dispatch(getYearlyOnboardStatisticsAction({}));
    dispatch(GetIncomeStatisticsAction({}));

  }, []);


  useEffect(() => {
    if (generalStats?.data) {
      setGeneralData((prev) =>
        prev.map((item) => ({
          ...item,
          value: Number(generalStats.data[item.key as keyof typeof generalStats.data]) ?? 0,
        }))
      );
    }
  }, [generalStats]);
  useEffect(() => {
    if (yearlyOnboardStats?.data) {
      const transformed = Object.entries(yearlyOnboardStats.data).map(([month, values]) => ({
        name: month.toUpperCase(),
        user: Number(values.user) || 0,
        business: Number(values.business) || 0,
        amt: Number(values.platform) || 0, // Optional if needed
      }));

      setYearlyOnbordStat(transformed);

    }
  }, [yearlyOnboardStats]);
  useEffect(() => {
    if (incomeStats.data) {
      setMonthlyStats((prev) =>
        prev.map((item) => ({
          ...item,
          amt: Number(incomeStats.data[monthKeyMap[item.name] as keyof typeof incomeStats.data]) / 1000000,
        }))
      );
    }
  }, [incomeStats.data]);

  return (
    <div className="a">
      <div className="b">
        {generalData.map(
          (v: { name: string; value: number; icon: React.ReactNode; }, index) => {
            return (
              <OverviewSmallBox
                title={v.name}
                digit={v.value | 0}
                icon={v.icon}
                key={index}
              />
            );
          }
        )}
      </div>
      <div className="p">
        <div className="c">
          <div className="d">
            <CustomerOnBoarding
              chartTitle="Customer Onboarding"
              newUsersLabel="Business"
              returningUsersLabel="user"
              data={yearlyOnbordStat}
              timePeriodOptions={["This Year", "Last Year"]}
              selectedTimePeriod="Last Year"
              PeriodChangeCallBack={(year) => dispatch(getYearlyOnboardStatisticsAction({ year }))}
            />
          </div>
          <div className="f">
            <KycPieChart
              chartTitle="KYC Rate"
              verifiedUsersLabel="Verified Users"
              unverifiedUsersLabel="Unverified Users"
              verifiedBusinessesLabel="Verified Businesses"
              unverifiedBusinessesLabel="Unverified Businesses"
              unverifiedColor="#FB1416"
              verifiedColor="#29C763"
            />
          </div>
        </div>
        <div className="g">
          <div className="h">
            <IncomeReporting
              chartTitle="Income Report (In millions)"
              dropdownOptions={[
                { value: "1", label: "This Year" },
                { value: "2", label: "Last Year" },
              ]}
              data={monthlyStats}
            />
          </div>
          <div className="i">
            <div className="o">Product Traffic</div>
            <div className="k">
              {data2.map((v: { name: string; value: number; }, index) => {
                return (
                  <div className="l" key={index}>
                    <div className="n">
                      <label
                        htmlFor=""
                        className="m"
                      >
                        {v.name}
                      </label>
                      <div>{v.value}</div>
                    </div>
                    <ProductVsStandard productValue={v.value} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AdminOverview;
