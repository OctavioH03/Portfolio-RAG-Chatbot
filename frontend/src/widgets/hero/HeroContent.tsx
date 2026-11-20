
import { Button } from "../../shared/ui/Button";
import { RiSendPlaneFill } from "react-icons/ri";

type HeroContentProps = {
    name: string;
    title: string;
    pitch: string;
}

export const HeroContent = ({ name, title, pitch }: HeroContentProps) => {
    return (
        <div className="flex flex-col gap-2 group">
            <h1 className="font-display md:text-8xl text-6xl font-bold text-text-primary py-5 group-hover:underline decoration-3 underline-offset-10">{name}</h1>
            <h2 className="font-body font-semibold md:text-6xl text-4xl text-text-secondary max-w-3xl">{title}</h2>
            <p className="font-body font-semibold md:text-xl text-l text-accent-secondary max-w-3xl">{pitch}</p>
            <div className="flex flex-row justify-end gap-4 py-12">
                <Button variantStyle="solid" color="primary" size="md">
                    Contact
                    <RiSendPlaneFill size={20}/>
                </Button>
                <Button variantStyle="outline" color="primary" size="lg">Learn More</Button>
            </div>
        </div>
    )
}