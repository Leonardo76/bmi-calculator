import cn from 'classnames';

interface LimitationCardProps {
    icon: string;
    title: string;
    text: string;
    className?: string;
}

export function LimitationCard({ icon, title, text, className }: LimitationCardProps) {
    return (
        <div className={cn(
            'bg-bg-card rounded-2xl p-8',
            'flex flex-col gap-4',
            'shadow-[16px_32px_56px_0px_rgba(143,174,207,0.25)]',
            className
        )}>
            <div className="flex items-center gap-4">
                <img src={icon} alt="" aria-hidden="true" className="w-8 h-8" />
                <h3 className="text-limitation-title">{title}</h3>
            </div>
            <p className="text-body">{text}</p>
        </div>
    );
}
