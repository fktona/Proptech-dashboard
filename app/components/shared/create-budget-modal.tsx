import { Icons } from "@/app/icons";
import Image from "next/image";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: <Icons.Filter size={24} color="#525252" />,
    title: "Set up annual budgets by account category",
    description: "Allocate funds across income and expense lines with full visibility.",
  },
  {
    icon: <Icons.Analytics size={24} color="#525252" />,
    title: "Track actuals vs budget in real time",
    description: "See how your community is performing against plan, month by month.",
  },
  {
    icon: <Icons.BarChart size={24} color="#525252" />,
    title: "Adjust figures and forecast with ease",
    description: "Edit amounts, apply percentage changes, or roll forward last year's data—all in one place.",
  },
];

interface CreateBudgetModalProps {
  onClose?: () => void;
  onCreate?: () => void;
}

export default function CreateBudgetModal({ onClose, onCreate }: CreateBudgetModalProps) {
  return (
    <div className="w-[min(426px,calc(100vw-2rem))] rounded-lg bg-white overflow-hidden shadow-xl">
      <div className="relative bg-[#0C2841] h-[190px] overflow-hidden ">
        <Image
          src="/blur-top.svg"
          alt=""
          fill
          className="object-cover object-top w-full h-full"
          priority
        />
        <div className="absolute inset-0 flex  mt-14   items-center justify-center">
         <Icons.CalculatorIcon  size={80}/>
        </div>
      </div>
      <div className="lg:px-[47px] px-5 pt-6 pb-4 flex flex-col gap-5">
        {FEATURES.map((f, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">{f.icon}</div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[16px] font-bold text-black-alt">{f.title}</p>
              <p className="text-[12px] font-normal text-mid-gray">{f.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="lg:px-[47px] px-5 pb-5">
        <button
          onClick={onCreate}
          className="w-full bg-surface text-white text-[16px] font-normal leading-[130%] tracking-[0.16px] py-4 rounded-full hover:bg-black/80 transition-colors"
        >
          Create Budget
        </button>
      </div>
    </div>
  );
}
