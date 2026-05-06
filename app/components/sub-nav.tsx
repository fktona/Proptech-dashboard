'use client'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { SUB_NAV_ITEMS } from '@/data/dummy'

const SubNavItem = ({
    label,
    icon,
    active,
    onClick,
}: {
    label: string
    icon: React.ReactNode
    active: boolean
    onClick: () => void
}) => {
    return (
        <button className={cn('flex items-center gap-2 px-[55px] py-[7px] rounded-lg', active && 'bg-deep-green/15')} onClick={onClick}>
            {icon}
            <span className={cn('text-[14px] font-bold', active ? 'text-deep-green' : 'text-deep-gray')}>{label}</span>
        </button>
    )
}

export default function SubNav() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <div className='hidden md:block border-b border-[#F4F4F5]'>
            <div className='flex items-center w-full max-w-[1440px] py-[15px] lg:px-[78px] md:px-10 mx-auto overflow-x-auto lg:justify-between justify-start gap-1 lg:gap-0 scrollbar-none'>
            {SUB_NAV_ITEMS.map((item, index) => {
                const isActive = index === activeIndex
                return (
                    <SubNavItem
                        key={index}
                        label={item.label}
                        icon={item.icon(isActive)}
                        active={isActive}
                        onClick={() => setActiveIndex(index)}
                    />
                )
            })}
        </div>
        </div>
    )
}