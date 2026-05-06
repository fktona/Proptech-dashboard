import React from 'react'
import { Icons } from '@/app/icons'
import { AmountCardProps } from '@/types'
import { formatAmount } from '@/lib/format-amount';





export default function AmountCard({ amount, amountColor, subtext, gain, percentChange }: AmountCardProps) {
  return (
    <div className='px-[15px] py-[13px] rounded-xl border border-[#E4E4E4] flex flex-col overflow-hidden'>
      <h2 className='lg:text-[19px] text-[13px] font-bold leading-[130%] truncate' style={{ color: amountColor }}>{formatAmount(amount)}</h2>
      <div className='flex items-center gap-1'>
      <span className='text-[10px] font-normal text-deep-gray mr-[3px]'>{subtext}</span>
      {gain ? <Icons.Gain color={amountColor} width={14} height={14} /> : <Icons.Loss color={amountColor} width={14} height={14} />}
        <span className='text-[10px] font-normal'
        style={{ color: amountColor }}
        >{percentChange}%</span>
        </div>
      </div>
    );
  }