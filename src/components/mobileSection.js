import { Container } from "react-bootstrap";

export const MobileSection = () => {
    return (
        <div className="w-full bg-[#1f1f1f] text-white">
            <Container>
                <div className="flex flex-col gap-1 py-2 text-xs sm:flex-row sm:items-center sm:justify-start sm:gap-6 sm:text-sm">
                    <div className="flex items-center gap-2">
                        <i className="fas fa-phone-alt"></i>
                        <span>+91 9136133510</span>
                    </div>

                    <div className="hidden h-4 w-px bg-white/30 sm:block"></div>

                    <div className="flex items-center gap-2">
                        <i className="fas fa-envelope"></i>
                        <span>support@coachingcrafters.com</span>
                    </div>
                </div>
            </Container>
        </div>
    );
};