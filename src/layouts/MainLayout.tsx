
import { Outlet } from 'react-router-dom';

export const MainLayout = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white shadow-sm p-4">
                <div className="container mx-auto">
                    <h1 className="text-xl font-bold text-primary-600">Bilingual Study</h1>
                </div>
            </header>
            <main className="container mx-auto py-8">
                <Outlet />
            </main>
        </div>
    );
};
