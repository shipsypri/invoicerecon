import { TopBar } from '@/components/TopBar';
import { Sidebar } from '@/components/Sidebar';
import { CarrierPayables } from '@/components/CarrierPayables';

export default function HomePage() {
  return (
    <div className="flex h-screen flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <CarrierPayables />
      </div>
    </div>
  );
}
