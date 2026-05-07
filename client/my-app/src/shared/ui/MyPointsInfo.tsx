import { motion } from 'framer-motion';

type Props = {
  points: number;
};

export function MyPointsInfo({ points }: Props) {
  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      className="relative flex flex-col border-2 py-2 px-6 rounded-xl items-center justify-center pt-2 min-w-[100px]"
    >
      <span className="text-white text-[18px] font-bold tracking-tight">
        {points.toLocaleString('en-US')}
      </span>
      <span className=" absolute bottom-[-15px] z-10 bg-zinc-950 p-1 text-[#8e8e93] text-[11px] uppercase font-bold tracking-widest mt-0.5">
        Points
      </span>
    </motion.div>
  );
}
