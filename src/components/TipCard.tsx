import cn from 'classnames';

interface TipCardProps {
    icon: string;
    title: string;
    text: string;
}

export function TipCard({ icon, title, text }: TipCardProps) {
    return (
        <div className={cn(
            'flex gap-10',
            'flex-col',
            'md:flex-row md:items-center',
            'lg:flex-col lg:items-start'
        )}>
            <img src={icon} alt="" aria-hidden="true" className="w-16 h-16 shrink-0" />
            <div className="flex flex-col gap-6">
                <h2 className="text-tip-title">{title}</h2>
                <p className="text-body">{text}</p>
            </div>
        </div>
    );
}
