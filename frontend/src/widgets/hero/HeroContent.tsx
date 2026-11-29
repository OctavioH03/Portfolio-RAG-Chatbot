
import { Button } from "../../shared/ui/Button";
import { RiSendPlaneFill } from "react-icons/ri";
import { SocialLinks } from "../../shared/ui/SocialLinks";

type HeroContentProps = {
    name: string;
    title: string;
    pitch: string;
}

export const HeroContent = ({ name, title, pitch }: HeroContentProps) => {
    const handleGoToContact = () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="flex flex-col gap-2 group">
            <h1 className="font-display md:text-8xl text-6xl font-bold text-text-primary py-5 group-hover:underline decoration-3 underline-offset-10">{name}</h1>
            <h2 className="font-body font-semibold md:text-6xl text-4xl text-text-secondary max-w-3xl">
                {title}
            </h2>
            <p className="font-body font-semibold md:text-lg text-base text-text-muted max-w-3xl">
                {pitch}
            </p>
            <div className="flex flex-row justify-between gap-4 py-12">
                <SocialLinks/>
                <Button
                    variantStyle="solid"
                    color="primary" size="md"
                    onClick={handleGoToContact}
                >
                    Contact
                    <RiSendPlaneFill size={20} />
                </Button>
            </div>
        </div>
    )
}