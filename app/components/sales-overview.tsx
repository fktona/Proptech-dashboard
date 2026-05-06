'use client';
import React, { useState } from 'react'
import { formatAmount } from '@/lib/format-amount';
import { AMOUNT_DATA } from '@/data/dummy';
import AmountCard from './shared/amount-card';
import BarChart from './shared/bar-chart';
import Tab from './shared/tab';


const TABS = ["1 Week", "1 Month", "1 Year"] as const;

export default function SalesOverview() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("1 Year");

  return (
    <div className='flex w-full min-w-0 flex-col rounded-2xl border border-[#E4E4E4]'>
      <div className='pt-4 pb-3 border-b border-[#E4E4E4] flex flex-col gap-[17px]'>
    <div className='flex items-center justify-between px-5.5 '>
     <div className='space-y-3'>
        <h1  className='text-[20px] text-black-alt font-bold'>Sales Overview</h1>
        <span className=' text-[12px] text-mid-gray'>Showing overview Jan 2022 - Sep 2022</span>
     </div>
     <button className='border border-[#D6D6D6] text-black-alt font-medium text-[12px] lg:px-[37px] lg:py-[15.5px] px-4 py-2 rounded-full whitespace-nowrap'>
       <span className='lg:hidden'>View</span>
       <span className='hidden lg:inline'>View Transactions</span>
     </button>
    </div>
    <div className='flex items-center gap-2 w-full px-5.5 justify-end'>
      {TABS.map((label) => (
        <Tab
          key={label}
          label={label}
          active={label === activeTab}
          onClick={() => setActiveTab(label)}
        />
      ))}
    </div>
    </div>
    <div className='flex lg:flex-row flex-col lg:items-center lg:justify-between px-5.5 pt-4 pb-3 gap-4'>
      <BarChart />
      <div className='grid  grid-cols-2 w-full lg:min-w-[53%] gap-x-4 gap-y-3.5'>
      {AMOUNT_DATA.map((item) => (
        <AmountCard key={item.amount} amount={item.amount} amountColor={item.amountColor} subtext={item.subtext} gain={item.gain} percentChange={item.percentChange} />
      ))}
      </div>
    </div>
    </div>
  )
}