import { Circle } from "lucide-react";

interface MemberInSelectProps {
    member: string;
    onClick: (member: string) => void;
}

export function MemberInSelect({ member, onClick }: MemberInSelectProps) {
    return (
        <div className="flex items-center p-2 hover:bg-gray-200 hover:cursor-pointer" onClick={() => onClick(member)}>
            <Circle color="cyan" size={16} />
            <p className="ml-2">{member}</p>
        </div>
    );
}