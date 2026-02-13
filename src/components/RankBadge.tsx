
import { Trophy, Medal, Crown } from 'lucide-react';
import clsx from 'clsx';

interface RankBadgeProps {
    level: number;
    size?: 'sm' | 'md' | 'lg';
}

export const RankBadge = ({ level, size = 'md' }: RankBadgeProps) => {
    let rank = 'Bronze';
    let color = 'text-amber-600 bg-amber-100';
    let Icon = Medal;

    if (level >= 20) {
        rank = 'Diamond';
        color = 'text-cyan-600 bg-cyan-100';
        Icon = Crown;
    } else if (level >= 10) {
        rank = 'Gold';
        color = 'text-yellow-600 bg-yellow-100';
        Icon = Trophy;
    } else if (level >= 5) {
        rank = 'Silver';
        color = 'text-slate-500 bg-slate-100';
        Icon = Medal;
    }

    const sizeClasses = {
        sm: 'p-1 text-xs',
        md: 'p-2 text-sm',
        lg: 'p-4 text-base',
    };

    const iconSizes = {
        sm: 14,
        md: 20,
        lg: 32,
    };

    return (
        <div className={clsx("flex items-center gap-2 rounded-lg font-bold", color, sizeClasses[size])}>
            <Icon size={iconSizes[size]} />
            <span>{rank} II</span>
        </div>
    );
};
