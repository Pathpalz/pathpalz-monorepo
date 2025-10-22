import OverviewSmallBox from "@/components/OverviewSmallBox/OverviewSmallBox";

import CustomerOnBoarding from "@/components/CustomerOnBoarding/CustomerOnBoarding";
import IncomeReporting from "@/components/IncomeReport/incomeReport";
import KycPieChart from "@/components/KycPieChart/kycPieChart";
import "./overview.css";

import ProductVsStandard from "@/components/ProductTraffic/ProductTraffic";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useEffect, useState } from "react";
import {
  GetGeneralStatisticsAction,
  GetStoreInventoryStatisticsAction,
  GetYearlyAuctionStatisticsAction,
  GetYearlySalesStatisticsAction,
} from "@/store/slices/businessSlice/overview";
function Overview() {
  const { generalStats, yearlySalesStats, biddingStats } = useAppSelector(
    (store) => store.businessOverview
  );
  const dispatch = useAppDispatch();
  const [localYearlySalesStats, setLocalYearlySalesStats] = useState([
    { name: "Jan", user: 0, guest: 0, amt: 0 },
    { name: "Feb", user: 0, guest: 0, amt: 0 },
    { name: "Mar", user: 0, guest: 0, amt: 0 },
    { name: "Apr", user: 0, guest: 0, amt: 0 },
    { name: "May", user: 0, guest: 0, amt: 0 },
    { name: "Jun", user: 0, guest: 0, amt: 0 },
    { name: "Jul", user: 0, guest: 0, amt: 0 },
    { name: "Aug", user: 0, guest: 0, amt: 0 },
    { name: "Sep", user: 0, guest: 0, amt: 0 },
    { name: "Oct", user: 0, guest: 0, amt: 0 },
    { name: "Nov", user: 0, guest: 0, amt: 0 },
    { name: "Dec", user: 0, guest: 0, amt: 0 },
  ]);
  const [localGeneralStats, setLocalGeneralStats] = useState([
    {
      key: "total_sales",
      name: "Total Sales",
      value: 0,
      icon: <Icon height={25} width={25} icon="solar:user-bold" />,
    },
    {
      key: "total_pending_orders",
      name: "Pending Orders",
      value: 0,
      icon: (
        <Icon
          height={25}
          width={25}
          icon="tdesign:undertake-transaction-filled"
        />
      ),
    },
    {
      key: "total_amount",
      name: "Total Transaction",
      value: 0,
      icon: <Icon height={25} width={25} icon="f7:giftcard-fill" />,
    },
    {
      key: "total_unit",
      name: "Total Unit",
      value: 0,
      icon: <Icon height={25} width={25} icon="f7:giftcard-fill" />,
    },
    {
      key: "total_sold",
      name: "Total Sold",
      value: 0,
      icon: <Icon height={25} width={25} icon="f7:giftcard-fill" />,
    },
  ]);

  useEffect(() => {
    if (generalStats?.data) {
      setLocalGeneralStats((prev) =>
        prev.map((item) => ({
          ...item,
          value:
            Number(
              generalStats.data[item.key as keyof typeof generalStats.data]
            ) ?? 0,
        }))
      );
    }
  }, [generalStats]);

  useEffect(() => {
    if (yearlySalesStats.data) {
      const transformed = Object.entries(yearlySalesStats.data).map(
        ([month, values]) => ({
          name: month.toUpperCase(),
          user: Number(values.user) || 0,
          guest: Number(values.guest) || 0,
          amt: Number(values.platform) || 0, // Optional if needed
        })
      );

      setLocalYearlySalesStats(transformed);
    }

    return () => {};
  }, [yearlySalesStats]);
  useEffect(() => {
    dispatch(GetGeneralStatisticsAction({}));
    dispatch(GetYearlySalesStatisticsAction({}));
    dispatch(GetYearlyAuctionStatisticsAction({}));
    dispatch(GetStoreInventoryStatisticsAction({}));

    return () => {};
  }, []);

  const data2 = [
    { name: "Bidding", value: 1000 },
    { name: "E-commerce", value: 9000 },
    { name: "Escrow", value: 1000 },
    { name: "Gift Card", value: 5000 },
    { name: "Storefront", value: 8000 },
  ];

  return (
    <div className="a">
      <div className="b">
        {localGeneralStats.map(
          (
            v: { name: string; value: number; icon: React.ReactNode },
            index
          ) => {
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
              chartTitle="Total Sales"
              newUsersLabel="business"
              returningUsersLabel="users"
              data={localYearlySalesStats as any}
            />
          </div>
          <div className="f">
            <KycPieChart
              data01={[
                {
                  name: "Group B",
                  value: biddingStats.data.total_won_bids,
                  fill: "#29c763",
                },
                {
                  name: "Group A",
                  value: biddingStats.data.total_bids,
                  fill: "#B04F50",
                },
              ]}
              chartTitle="Bid and Escrow"
              verifiedUsersLabel="Bid Won"
              unverifiedUsersLabel="Bid Lost"
              verifiedBusinessesLabel="Escrow Accepted"
              unverifiedBusinessesLabel="Escrow Declined"
              unverifiedColor="#FB1416"
              verifiedColor="#29C763"
            />
          </div>
        </div>
        <div className="g">
          <div className="h">
            <IncomeReporting chartTitle="Sales Report" />
          </div>
          <div className="i">
            <div className="o">Top-Selling Products</div>
            <div className="k">
              {data2.map((v: { name: string; value: number }, index) => {
                return (
                  <div className="l" key={index}>
                    <div className="n">
                      <label htmlFor="" className="m">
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
export default Overview;
