import { ReactNode } from 'react'
import Sidebar from '@/components/sidebar/Sidebar'


type Props = {
  children: ReactNode;
};

export default function HomeLayout({ children }: Props) {
  return (
    <main>
      <Sidebar />
      <div className="content">
        {children}
      </div>
    </main>
  );
}
