import { Button } from '../button'
import { Link } from 'react-router-dom'
import { ArrowUpRight, type LucideIcon } from 'lucide-react'
import { cn } from 'cn';

interface ButtonLinkProps extends Partial<HTMLButtonElement> {
    label: string;
    to: string;
    isExternal?: boolean;
    icon?: LucideIcon
    variant?: "link" | "default" | "outline" | "secondary" | "ghost" | "destructive" | null | undefined
}
function ButtonLink({ to, label, variant = "outline", isExternal = false, className, icon: Icon = ArrowUpRight }: ButtonLinkProps) {
    return (
        <Button asChild size="lg" variant={variant} className={cn("text-xs text-primary dark:text-white font-bold", className)}>
            {isExternal ?
                <a href={to} target="_blank">
                    <span>{label}</span>
                    <Icon />
                </a> :
                <Link to={to}>
                    <span>{label}</span>
                    <Icon />
                </Link>
            }
        </Button>
    )
}

export default ButtonLink