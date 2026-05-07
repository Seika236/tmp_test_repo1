import Image from 'next/image';
import { MyHeader } from '../widgets/header';
import { MyUserBar } from '../widgets/user-profile';
import { MyInfoCard } from '../shared';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <MyHeader />
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <MyUserBar />
        <MyInfoCard />
      </main>
    </div>
  );
}
