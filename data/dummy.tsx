import { JSX } from "react";
import { Icons } from "@/app/icons";
import { AmountCardProps, BarGroup } from "@/types";

export const DEFAULT_DATA: BarGroup[] = [
    { label: "Jan", values: [35, 27, 10] },
    { label: "Feb", values: [5,  27, 10] },
    { label: "Mar", values: [14, 6,  3]  },
    { label: "Apr", values: [14, 25, 10] },
    { label: "May", values: [10, 2,  7]  },
    { label: "Jun", values: [36, 48, 7]  },
    { label: "Jul", values: [23, 36, 17] },
    { label: "Aug", values: [23, 6,  17] },
    { label: "Sep", values: [36, 33, 6]  },
    { label: "Oct", values: [20, 15, 8]  },
    { label: "Nov", values: [28, 22, 12] },
    { label: "Dec", values: [18, 30, 9]  },
  ];




export const SUB_NAV_ITEMS: { label: string; icon: (active: boolean) => JSX.Element }[] = [
  { label: 'Dashboard',    icon: (a) => <Icons.HomeFilled   stroke={a ? '#176D58' : '#111111'} color={a ? '#176D58' : 'none'} /> },
  { label: 'Listing',      icon: (a) => <Icons.Listing      stroke={a ? '#176D58' : '#111111'} color={a ? '#176D58' : 'none'} /> },
  { label: 'Users',        icon: (a) => <Icons.User         stroke={a ? '#176D58' : '#111111'} color={a ? '#176D58' : '#111111'} /> },
  { label: 'Requests',     icon: (a) => <Icons.Request      stroke={a ? '#176D58' : '#111111'} color={a ? '#176D58' : 'none'} /> },
  { label: 'Applications', icon: (a) => <Icons.Application  stroke={a ? '#176D58' : '#111111'} color={a ? '#176D58' : 'none'} /> },
  { label: 'Tasks',        icon: (a) => <Icons.Tasks        stroke={a ? '#176D58' : '#111111'} color={a ? '#176D58' : 'none'} /> },
]

export const AMOUNT_DATA: AmountCardProps[] = [
  {
    amount: 12_000_000.00,
    amountColor: '#4545FE',
    subtext: 'Total Inflow',
    gain: true,
    percentChange: 2.5,
  },
  {
    amount: 50_000_000.00,
    amountColor: '#12B76A',
    subtext: 'MRR',
    gain: true,
    percentChange: 2.5,
  },
  {
    amount: 200_000_000.00,
    amountColor: '#14B8A6',
    subtext: 'Commission Revenue',
    gain: true,
    percentChange: 0.5,
  },
  {
    amount: 100_000_000.00,
    amountColor: '#F04438',
    subtext: 'GMV',
    gain: false,
    percentChange: 0.5,
  },
];

export const FEATURED_LISTINGS = [
  {
    badge: "MOST CLICKED",
    title: "Urban Prime Plaza Premiere",
    image: "/house1.png",
    dotCount: 2,
  },
  {
    badge: "MOST WATCHLISTED",
    title: "Urban Prime Plaza Premiere",
    image: "/house2.png",
    dotCount: 5,
  },
  {
    badge: "HOTTEST LISTING",
    title: "Urban Prime Plaza Premiere",
    image: "/house3.png",
    dotCount: 5,
  },
];

// ₦